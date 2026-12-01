import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProductDto } from './dtos/create-product.dto.js';
import { UpdateProductDto } from './dtos/update-product.dto.js';
import { UpdateVariantDto } from './dtos/update-variant.dto.js';
import { CreateProductVariantDto } from './dtos/create-product-variant.dto.js';
import { CloudinaryService } from '../cloudinary/cloudinary.service.js';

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

  async uploadProductVariantImage(
    productId: string,
    variantId: string,
    imageUrl: string,
  ) {
    return await this.prismaService.$transaction(async (tx) => {
      const productVariant = await tx.productVariant.findUnique({
        where: { id: variantId, productId },
      });
      if (!productVariant) throw new NotFoundException('Product not found');

      return await tx.productVariant.update({
        where: { id: productVariant.id },
        data: {},
      });
    });
  }
}
