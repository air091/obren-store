import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { generateSlug } from '../utils/slug.js';
import { CloudinaryService } from '../cloudinary/cloudinary.service.js';

@Injectable()
export class ProductsService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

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

  async create(
    createdById: string,
    createProductDto: CreateProductDto,
    images: Express.Multer.File[] = [],
  ) {
    const { name, price, description, isPublished, featured } =
      createProductDto;

    // A published product must have at least one image.
    if (isPublished && images.length === 0) {
      throw new BadRequestException(
        'A product must have at least one image before publishing.',
      );
    }

    const slug = await this.generateUniqueSlug(name);

    const uploadedImages: {
      publicId: string;
      secureUrl: string;
      sortOrder: number;
      isDefault: boolean;
    }[] = [];

    try {
      // Upload images to Cloudinary.
      for (const [index, image] of images.entries()) {
        const uploadedImage = await this.cloudinaryService.uploadImage(
          image.buffer,
          'obren-store/products',
        );

        uploadedImages.push({
          publicId: uploadedImage.publicId,
          secureUrl: uploadedImage.url,
          sortOrder: index,
          isDefault: index === 0,
        });
      }

      // Save product and image records in PostgreSQL.
      return await this.prismaService.products.create({
        data: {
          name,
          slug,
          price,
          description,
          isPublished: isPublished ?? false,
          featured: featured ?? false,
          createdById,

          images: {
            create: uploadedImages.map((image) => ({
              publicId: image.publicId,
              secureUrl: image.secureUrl,
              sortOrder: image.sortOrder,
              isDefault: image.isDefault,
            })),
          },
        },
        include: {
          images: {
            orderBy: {
              sortOrder: 'asc',
            },
          },
        },
      });
    } catch (error) {
      // Clean up uploaded Cloudinary images if something fails.
      await Promise.allSettled(
        uploadedImages.map((image) =>
          this.cloudinaryService.deleteImage(image.publicId),
        ),
      );

      throw error;
    }
  }

  async findAll() {
    return await this.prismaService.products.findMany({
      where: { isPublished: true, deletedAt: null },
      select: {
        id: true,
        name: true,
        slug: true,
        price: true,
        description: true,
        isPublished: true,
        featured: true,
        images: {
          orderBy: { sortOrder: 'asc' },
          select: {
            id: true,
            publicId: true,
            secureUrl: true,
            sortOrder: true,
            isDefault: true,
            altText: true,
          },
        },
      },
    });
  }

  async findAllAdmin() {
    return await this.prismaService.products.findMany({
      select: {
        id: true,
        name: true,
        slug: true,
        price: true,
        description: true,
        isPublished: true,
        featured: true,
        images: {
          orderBy: { sortOrder: 'asc' },
          select: {
            id: true,
            publicId: true,
            secureUrl: true,
            sortOrder: true,
            isDefault: true,
            altText: true,
            createdAt: true,
          },
        },
        createdBy: { select: { id: true, name: true } },
        updatedBy: { select: { id: true, name: true } },
        createdAt: true,
        updatedAt: true,
        deletedAt: true,
      },
    });
  }

  async findOne(slug: string) {
    const product = await this.prismaService.products.findUnique({
      where: { slug, isPublished: true, deletedAt: null },
      select: {
        id: true,
        name: true,
        slug: true,
        price: true,
        description: true,
        isPublished: true,
        featured: true,
        images: {
          orderBy: { sortOrder: 'asc' },
          select: {
            id: true,
            publicId: true,
            secureUrl: true,
            sortOrder: true,
            isDefault: true,
            altText: true,
          },
        },
      },
    });
    if (!product) throw new NotFoundException('Product not found');

    return;
  }

  async findOneByIdAdmin(id: string) {
    const product = await this.prismaService.products.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        slug: true,
        price: true,
        description: true,
        isPublished: true,
        featured: true,
        images: {
          orderBy: { sortOrder: 'asc' },
          select: {
            id: true,
            publicId: true,
            secureUrl: true,
            sortOrder: true,
            isDefault: true,
            altText: true,
            createdAt: true,
          },
        },
        createdBy: { select: { id: true, name: true } },
        updatedBy: { select: { id: true, name: true } },
        createdAt: true,
        updatedAt: true,
        deletedAt: true,
      },
    });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async update(
    updatedById: string,
    id: string,
    updateProductDto: UpdateProductDto,
  ) {
    const product = await this.findOneByIdAdmin(id);

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    const { name, price, description, isPublished, featured } =
      updateProductDto;

    let slug: string | undefined;

    // Generate a new slug only when the name changes.
    if (name !== undefined && name !== product?.name) {
      slug = await this.generateUniqueSlug(name);
    }

    return this.prismaService.products.update({
      where: { id },
      data: {
        ...(name !== undefined && { name }),
        ...(slug !== undefined && { slug }),
        ...(price !== undefined && { price }),
        ...(description !== undefined && { description }),
        ...(isPublished !== undefined && { isPublished }),
        ...(featured !== undefined && { featured }),

        updatedById,
      },
      select: {
        id: true,
        name: true,
        slug: true,
        price: true,
        description: true,
        isPublished: true,
        featured: true,
        createdBy: { select: { id: true, name: true } },
        updatedBy: { select: { id: true, name: true } },
        createdAt: true,
        updatedAt: true,
        deletedAt: true,
      },
    });
  }

  async remove(updatedById: string, id: string) {
    const product = await this.findOneByIdAdmin(id);

    if (!product || product.deletedAt !== null) {
      throw new NotFoundException('Product not found');
    }

    await this.prismaService.products.update({
      where: { id },
      data: {
        updatedById,
        deletedAt: new Date(),
      },
    });
  }
}
