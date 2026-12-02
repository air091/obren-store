import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateVariantDto } from './dtos/create-variant.dto.js';

@Injectable()
export class ProductVariantsService {
  constructor(private readonly prismaService: PrismaService) {}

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
}
