import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { generateSlug } from '../utils/slug.js';

@Injectable()
export class CategoriesService {
  constructor(private readonly prismaService: PrismaService) {}

  private async generateUniqueSlug(name: string): Promise<string> {
    const baseSlug = generateSlug(name);
    let slug = baseSlug;
    let counter = 2;

    while (
      await this.prismaService.categories.findUnique({
        where: { slug },
      })
    ) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    return slug;
  }

  async create(createdById: string, createCategoryDto: CreateCategoryDto) {
    const { name, description } = createCategoryDto;

    const slug = await this.generateUniqueSlug(name);

    return this.prismaService.categories.create({
      data: {
        name,
        slug,
        description,
        createdById,
      },
    });
  }

  async findAll() {
    return this.prismaService.categories.findMany({
      where: {
        deletedAt: null,
      },
      orderBy: {
        name: 'asc',
      },
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        createdAt: true,
      },
    });
  }

  async findOne(slug: string) {
    const category = await this.prismaService.categories.findFirst({
      where: {
        slug,
        deletedAt: null,
      },
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        createdAt: true,
      },
    });

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return category;
  }

  async update(
    id: string,
    updatedById: string,
    updateCategoryDto: UpdateCategoryDto,
  ) {
    const category = await this.prismaService.categories.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    const { name, description } = updateCategoryDto;

    let slug = category.slug;

    if (name && name !== category.name) {
      slug = await this.generateUniqueSlug(name);
    }

    return this.prismaService.categories.update({
      where: { id },
      data: {
        name,
        description,
        slug,
        updatedById,
      },
    });
  }

  async remove(id: string) {
    const category = await this.prismaService.categories.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return this.prismaService.categories.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });
  }
}
