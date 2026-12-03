import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateVariantDto } from './dtos/create-variant.dto.js';
import { UpdateVariantDto } from './dtos/update-variant.dto.js';
import { CloudinaryService } from '../cloudinary/cloudinary.service.js';

@Injectable()
export class ProductVariantsService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  async create(productId: string, createVariantDto: CreateVariantDto) {
    const { name, size, price, comparedAtPrice, stockQuantity } =
      createVariantDto;

    const product = await this.prismaService.product.findUnique({
      where: { id: productId },
      select: { id: true },
    });

    if (!product) throw new NotFoundException('Product not found');

    const generatedSku = 'PR-' + Date.now();
    return await this.prismaService.productVariant.create({
      data: {
        productId: product.id,
        sku: generatedSku,
        name,
        size,
        price,
        comparedAtPrice,
        stockQuantity,
      },
      include: {
        product: true,
        images: true,
      },
    });
  }

  async findOne(productId: string, variantId: string) {
    const product = await this.prismaService.product.findUnique({
      where: { id: productId },
      select: { id: true },
    });
    if (!product) throw new NotFoundException('Product not found');

    return await this.prismaService.productVariant.findFirst({
      where: { id: variantId, productId: product.id },
      include: { product: true, images: true },
    });
  }

  async setDefaultVariant(productId: string, variantId: string) {
    return await this.prismaService.$transaction(async (tx) => {
      // 1. check product existence
      const product = await tx.product.findUnique({
        where: { id: productId },
        select: { id: true },
      });
      if (!product) throw new NotFoundException('Product not found');

      // 2. check variant existence
      const variant = await tx.productVariant.findFirst({
        where: { id: variantId, productId: product.id },
      });
      if (!variant) throw new NotFoundException('Product variant not found');

      // 3. set all variants default to false
      await tx.productVariant.updateMany({
        where: { productId: product.id },
        data: { isDefault: false },
      });

      // 4. set specific variant default to true
      return tx.productVariant.update({
        where: { id: variant.id },
        data: { isDefault: true },
      });
    });
  }

  async updateProductVariant(
    productId: string,
    variantId: string,
    updateVariantDto: UpdateVariantDto,
  ) {
    const { name, size, price, comparedAtPrice, stockQuantity } =
      updateVariantDto;
    return await this.prismaService.$transaction(async (tx) => {
      // validate product variant
      const productVariant = await tx.productVariant.findFirst({
        where: { id: variantId, productId, deletedAt: null },
        select: { id: true },
      });
      if (!productVariant)
        throw new NotFoundException('Product variant not found');

      // update variant
      return await tx.productVariant.update({
        where: { id: productVariant.id },
        data: {
          name,
          size,
          price,
          comparedAtPrice,
          stockQuantity,
        },
        include: {
          product: true,
          images: true,
        },
      });
    });
  }

  async uploadVariantImages(
    productId: string,
    variantId: string,
    files: Express.Multer.File[],
  ) {
    if (!files || files.length === 0)
      throw new BadRequestException('Please upload at least one image');

    // validate variant product
    const variant = await this.prismaService.productVariant.findFirst({
      where: { id: variantId, productId },
    });

    if (!variant) throw new NotFoundException('Product variant not found');

    const imageStats = await this.prismaService.productImage.aggregate({
      where: { variantId },
      _max: { sortOrder: true },
      _count: { _all: true },
    });

    // image information
    const startingOrder = (imageStats._max.sortOrder ?? -1) + 1;
    const isFirstUpload = imageStats._count._all === 0;

    // upload images to cloudinary
    const uploadedImages =
      await this.cloudinaryService.uploadMultipleImages(files);

    try {
      // save images to database
      const images = await this.prismaService.$transaction(async (tx) => {
        const publicIds = uploadedImages.map((image) => image.public_id);

        await tx.productImage.createMany({
          data: uploadedImages.map((image, index) => ({
            variantId,
            link: image.secure_url,
            cloudinaryPublicId: image.public_id,
            sortOrder: startingOrder + index,
            isPrimary: isFirstUpload && index === 0,
          })),
        });

        return tx.productImage.findMany({
          where: { variantId, cloudinaryPublicId: { in: publicIds } },
          orderBy: {
            sortOrder: 'asc',
          },
        });
      });

      return { message: 'Images uploaded successfully', images };
    } catch (error) {
      // clean cloudinary
      await Promise.allSettled(
        uploadedImages.map((image) =>
          this.cloudinaryService.deleteImage(image.public_id),
        ),
      );

      throw error;
    }
  }

  async softDeleteProductVariant(productId: string, variantId: string) {
    return await this.prismaService.$transaction(async (tx) => {
      // validate product variant
      const productVariant = await tx.productVariant.findFirst({
        where: { id: variantId, productId, deletedAt: null },
        select: { id: true },
      });

      if (!productVariant)
        throw new NotFoundException('Product variant not found');

      // update variant
      return await tx.productVariant.update({
        where: { id: productVariant.id },
        data: {
          deletedAt: new Date(),
        },
      });
    });
  }
}
