import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProductDto } from './dtos/create-product.dto.js';
import { UpdateProductDto } from './dtos/update-product.dto.js';
import { UpdateVariantDto } from './dtos/update-variant.dto.js';
import { CreateProductVariantDto } from '../product-variants/dtos/create-variant.dto.js';
import { CloudinaryService } from '../cloudinary/cloudinary.service.js';
import { UploadApiResponse } from 'cloudinary';

@Injectable()
export class ProductsService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  async create(createProductDto: CreateProductDto, userId: string) {
    let {
      name,
      description,
      title,
      size,
      price,
      comparedAtPrice,
      stockQuantity,
    } = createProductDto;

    return await this.prismaService.$transaction(async (tx) => {
      const slug = name.trim().toLowerCase().replace('/\s+/g', '-');
      const product = await tx.product.create({
        data: {
          name,
          slug,
          description,
          createdById: userId,
        },
      });

      const generatedSku = 'PR-' + Date.now();

      return await tx.productVariant.create({
        data: {
          productId: product.id,
          sku: generatedSku,
          title,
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

  async createVariant(
    productId: string,
    createProductVariantDto: CreateProductVariantDto,
  ) {
    const { title, size, price, comparedAtPrice, stockQuantity } =
      createProductVariantDto;
    const product = await this.findOne(productId);

    const generatedSku = 'PR-' + Date.now();
    return await this.prismaService.productVariant.create({
      data: {
        productId: product.id,
        sku: generatedSku,
        title,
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

  async setPrimaryVariant(productId: string, variantId: string) {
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

  async findAll() {
    return await this.prismaService.product.findMany({
      include: {
        variants: {
          include: {
            images: true,
          },
        },
      },
    });
  }

  async findAllAvailable() {
    return await this.prismaService.product.findMany({
      where: { deletedAt: null },
      include: {
        variants: { include: { images: true } },
      },
    });
  }

  async findOne(id: string) {
    const product = await this.prismaService.product.findUnique({
      where: { id },
      include: {
        variants: { include: { images: true } },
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
          variants: { include: { images: true } },
        },
      });
    });
  }

  async updateProductVariant(
    productId: string,
    variantId: string,
    updateVariantDto: UpdateVariantDto,
  ) {
    const { title, size, price, comparedAtPrice, stockQuantity } =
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
          title,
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

  async softDeleteProduct(productId: string, userId: string) {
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
}
