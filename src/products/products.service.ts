import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProductDto } from './dtos/create-product.dto.js';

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
}
