import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProductDto } from './dtos/create-product.dto.js';
import { UpdateProductDto } from './dtos/update-product.dto.js';
import { CloudinaryService } from '../cloudinary/cloudinary.service.js';

@Injectable()
export class ProductsService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  async create(createProductDto: CreateProductDto, userId: string) {
    return await this.prismaService.$transaction(async (tx) => {
      let {
        // product
        name,
        description,

        // variant
        title,
        size,
        price,
        category,
        comparedAtPrice,
        stockQuantity,
        isDefault,
      } = createProductDto;

      // create slug
      const slug = name.trim().toLowerCase().replace('/\s+/g', '-');

      // create product
      const product = await tx.product.create({
        data: {
          name,
          slug,
          description,
          createdById: userId,
        },
        select: { id: true },
      });

      const generatedSku = 'PR-' + Date.now();

      await tx.productVariant.create({
        data: {
          productId: product.id,
          sku: generatedSku,
          title,
          size,
          price,
          category,
          comparedAtPrice,
          stockQuantity,
          isDefault,
          createdById: userId,
        },
        select: { id: true },
      });

      return await tx.product.findUnique({
        where: { id: product.id },
        include: {
          images: true,
          variants: true,
        },
      });
    });
  }

  // admin
  async findAll() {
    return await this.prismaService.product.findMany({
      include: {
        variants: true,
        images: true,
      },
    });
  }

  async findAllAvailable() {
    return await this.prismaService.product.findMany({
      where: { deletedAt: null },
      include: {
        variants: { where: { deletedAt: null } },
        images: true,
      },
    });
  }

  // admin
  async findOne(id: string) {
    const product = await this.prismaService.product.findUnique({
      where: { id },
      include: {
        variants: true,
        images: true,
      },
    });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async findOneAvailable(id: string) {
    const product = await this.prismaService.product.findUnique({
      where: { id, deletedAt: null },
      include: {
        variants: { where: { deletedAt: null } },
        images: true,
      },
    });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async updateProduct(
    id: string,
    updateProductDto: UpdateProductDto,
    userId: string,
  ) {
    const { name, description } = updateProductDto;
    return await this.prismaService.$transaction(async (tx) => {
      const product = await tx.product.findUnique({
        where: { id },
        select: { id: true },
      });

      if (!product) throw new NotFoundException('Product not found');

      const slug =
        name !== undefined ? name?.trim().replace(/\s+/g, '-') : undefined;
      return await tx.product.update({
        where: {
          id: product.id,
        },
        data: {
          name,
          slug,
          description,
          updatedById: userId,
        },
        include: {
          variants: true,
          images: true,
        },
      });
    });
  }

  async softDelete(productId: string, userId: string) {
    return await this.prismaService.$transaction(async (tx) => {
      const product = await tx.product.findUnique({
        where: { id: productId, deletedAt: null },
        select: { id: true },
      });

      if (!product) throw new NotFoundException('Product not found');

      return await tx.product.update({
        where: { id: product.id },
        data: {
          updatedById: userId,
          deletedAt: new Date(),
        },
      });
    });
  }

  async uploadProductImages(productId: string, files: Express.Multer.File[]) {
    if (!files || files.length === 0)
      throw new BadRequestException('Please upload at least one image');

    // validate product
    const product = await this.prismaService.product.findUnique({
      where: { id: productId },
    });

    if (!product) throw new NotFoundException('Product variant not found');

    const imageStats = await this.prismaService.productImage.aggregate({
      where: { productId },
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
            productId,
            link: image.secure_url,
            cloudinaryPublicId: image.public_id,
            sortOrder: startingOrder + index,
            isPrimary: isFirstUpload && index === 0,
          })),
        });

        return tx.productImage.findMany({
          where: { productId, cloudinaryPublicId: { in: publicIds } },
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
}
