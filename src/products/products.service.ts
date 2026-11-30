import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProductDto } from './dtos/create-product.dto.js';
import { UpdateProductDto } from './dtos/update-product.dto.js';

@Injectable()
export class ProductsService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(createProductDto: CreateProductDto, userId: string) {
    let {
      name,
      description,
      status,
      title,
      size,
      price,
      comparedAtPrice,
      stockQuantity,
    } = createProductDto;

    return await this.prismaService.$transaction(async (tx) => {
      const slug = name.trim().toLowerCase().replace(' ', '-');
      const product = await tx.product.create({
        data: {
          name,
          slug,
          description,
          status,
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
      });
    });
  }

  async findAll() {
    return await this.prismaService.product.findMany({
      include: {
        images: true,
        variants: true,
      },
    });
  }

  async findOne(id: string) {
    const product = await this.prismaService.product.findUnique({
      where: { id },
      include: {
        images: true,
        variants: true,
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
    const { name, description, status } = updateProductDto;
    return await this.prismaService.$transaction(async (tx) => {
      const product = await this.findOne(id);

      const slug = name?.trim().replace(' ', '-');
      return await tx.product.update({
        where: {
          id: product.id,
        },
        data: {
          name,
          slug,
          description,
          status,
          updatedById: userId,
        },
        include: {
          images: true,
          variants: true,
        },
      });
    });
  }
}
