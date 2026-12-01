import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';

@Injectable()
export class CloudinaryService {
  constructor(private configService: ConfigService) {
    cloudinary.config({
      cloud_name: this.configService.getOrThrow<string>(
        'CLOUDINARY_CLOUD_NAME',
      ),
      api_key: this.configService.getOrThrow<string>('CLOUDINARY_API_KEY'),
      api_secret: this.configService.getOrThrow<string>(
        'CLOUDINARY_API_SECRET',
      ),
      secure: true,
    });
  }

  async uploadImage(file: Express.Multer.File): Promise<UploadApiResponse> {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: 'obren-store/products',
          resource_type: 'image',
        },

        (error, result) => {
          if (error) return reject(error);

          if (!result) return reject(new Error('Image upload failed'));
          resolve(result);
        },
      );
      uploadStream.end(file.buffer);
    });
  }

  async uploadMultipleImages(
    files: Express.Multer.File[],
  ): Promise<UploadApiResponse[]> {
    const results = await Promise.allSettled(
      files.map((file) => this.uploadImage(file)),
    );

    const successfulUploads = results
      .filter(
        (result): result is PromiseFulfilledResult<UploadApiResponse> =>
          result.status === 'fulfilled',
      )
      .map((result) => result.value);

    const failedUpload = results.find((result) => result.status === 'rejected');

    if (failedUpload) {
      await Promise.allSettled(
        successfulUploads.map((image) => this.deleteImage(image.public_id)),
      );
      throw failedUpload.reason;
    }

    return successfulUploads;
  }

  async deleteImage(publicId: string) {
    return cloudinary.uploader.destroy(publicId, { resource_type: 'image' });
  }
}
