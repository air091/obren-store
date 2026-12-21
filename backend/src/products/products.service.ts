import { ConflictException, Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import slugify from 'slugify';
import { generateSlug } from '../utils/slug.js';

@Injectable()
export class ProductsService {
  constructor(private readonly prismaService: PrismaService) {}

  private async generateUniqueSlug(name: string): Promise<string> {
    const baseSlug = generateSlug(name);

    let slug = baseSlug;
    let counter = 2;

    while (
      await this.prismaService.products.findUnique({
        where: { slug },
      })
    ) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    return slug;
  }

  async create(createdById: string, createProductDto: CreateProductDto) {
    const { name, price, description, isPublished, featured } =
      createProductDto;

    const slug = await this.generateUniqueSlug(name);

    const existingProduct = await this.prismaService.products.findUnique({
      where: { slug },
    });

    if (existingProduct) {
      throw new ConflictException('Product slug already exists');
    }

    return this.prismaService.products.create({
      data: {
        name,
        slug,
        price,
        description,
        isPublished: isPublished ?? false,
        featured: featured ?? false,
        createdById,
      },
    });
  }

  findAll() {
    return `This action returns all products`;
  }

  findOne(id: string) {
    return `This action returns a #${id} product`;
  }

  update(id: string, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  remove(id: string) {
    return `This action removes a #${id} product`;
  }
}
