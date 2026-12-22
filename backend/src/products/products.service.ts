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
import { ReorderProductImagesDto } from './dto/reorder-product-images.dto.js';
import { PaginationQueryDto } from './dto/pagination-query.dto.js';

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

  async getAdminStats() {
    const [totalProducts, publishedProducts, draftProducts] =
      await this.prismaService.$transaction([
        this.prismaService.products.count({
          where: {
            deletedAt: null,
          },
        }),

        this.prismaService.products.count({
          where: {
            deletedAt: null,
            isPublished: true,
          },
        }),

        this.prismaService.products.count({
          where: {
            deletedAt: null,
            isPublished: false,
          },
        }),
      ]);

    return {
      totalProducts,
      publishedProducts,
      draftProducts,
    };
  }

  async create(
    createdById: string,
    createProductDto: CreateProductDto,
    images: Express.Multer.File[] = [],
  ) {
    const { name, price, description, isPublished, featured, categoryIds } =
      createProductDto;

    if (isPublished && images.length === 0) {
      throw new BadRequestException(
        'A product must have at least one image before publishing.',
      );
    }

    if (categoryIds && categoryIds.length > 0) {
      const categories = await this.prismaService.categories.findMany({
        where: {
          id: { in: categoryIds },
          deletedAt: null,
        },
        select: {
          id: true,
        },
      });

      if (categories.length !== categoryIds.length) {
        throw new BadRequestException(
          'One or more categories are invalid or deleted.',
        );
      }
    }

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

          productCategories: {
            create: (categoryIds ?? []).map((categoryId) => ({
              category: {
                connect: { id: categoryId },
              },
            })),
          },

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
          productCategories: {
            include: {
              category: {
                select: {
                  id: true,
                  name: true,
                  slug: true,
                },
              },
            },
          },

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

  async addImages(
    updatedById: string,
    productId: string,
    images: Express.Multer.File[],
  ) {
    const product = await this.prismaService.products.findFirst({
      where: {
        id: productId,
        deletedAt: null,
      },
      include: {
        images: {
          orderBy: {
            sortOrder: 'desc',
          },
        },
      },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    const currentImageCount = product.images.length;
    const nextSortOrder =
      currentImageCount > 0 ? product.images[0].sortOrder + 1 : 0;

    const hasDefaultImage = product.images.some((image) => image.isDefault);

    const uploadedImages: {
      publicId: string;
      secureUrl: string;
      sortOrder: number;
      isDefault: boolean;
    }[] = [];

    try {
      for (const [index, image] of images.entries()) {
        const uploadedImage = await this.cloudinaryService.uploadImage(
          image.buffer,
          'obren-store/products',
        );

        uploadedImages.push({
          publicId: uploadedImage.publicId,
          secureUrl: uploadedImage.url,
          sortOrder: nextSortOrder + index,
          isDefault: !hasDefaultImage && index === 0,
        });
      }

      await this.prismaService.products.update({
        where: { id: product.id, deletedAt: null },
        data: { updatedById },
      });

      return await this.prismaService.productImages.createMany({
        data: uploadedImages.map((image) => ({
          productId,
          publicId: image.publicId,
          secureUrl: image.secureUrl,
          sortOrder: image.sortOrder,
          isDefault: image.isDefault,
        })),
      });
    } catch (error) {
      await Promise.allSettled(
        uploadedImages.map((image) =>
          this.cloudinaryService.deleteImage(image.publicId),
        ),
      );

      throw error;
    }
  }

  async findAllAdmin(paginationQueryDto: PaginationQueryDto) {
    const {
      page,
      limit,
      search,
      featured,
      isPublished,
      sortBy,
      sortOrder,
      category,
    } = paginationQueryDto;

    const skip = (page - 1) * limit;
    const orderBy = {
      [sortBy]: sortOrder,
    };
    const where = {
      deletedAt: null,

      ...(search?.trim()
        ? {
            name: {
              contains: search.trim(),
              mode: 'insensitive' as const,
            },
          }
        : {}),

      ...(featured !== undefined ? { featured } : {}),

      ...(isPublished !== undefined ? { isPublished } : {}),

      ...(category
        ? {
            productCategories: {
              some: {
                category: {
                  slug: category,
                  deletedAt: null,
                },
              },
            },
          }
        : {}),
    };

    const [products, total] = await this.prismaService.$transaction([
      this.prismaService.products.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        select: {
          id: true,
          name: true,
          slug: true,
          price: true,
          description: true,
          isPublished: true,
          featured: true,

          productCategories: {
            where: {
              category: {
                deletedAt: null,
              },
            },
            select: {
              category: {
                select: {
                  id: true,
                  name: true,
                  slug: true,
                },
              },
            },
          },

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
      }),

      this.prismaService.products.count({ where }),
    ]);

    return {
      data: products,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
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

        productCategories: {
          where: {
            category: {
              deletedAt: null,
            },
          },
          select: {
            category: {
              select: {
                id: true,
                name: true,
                slug: true,
              },
            },
          },
        },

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

    const { name, price, description, isPublished, featured, categoryIds } =
      updateProductDto;

    if (isPublished === true && !product.images.length) {
      throw new BadRequestException(
        'A product must have at least one image before publishing.',
      );
    }

    if (categoryIds !== undefined && categoryIds.length > 0) {
      const categories = await this.prismaService.categories.findMany({
        where: {
          id: { in: categoryIds },
          deletedAt: null,
        },
        select: {
          id: true,
        },
      });

      if (categories.length !== categoryIds.length) {
        throw new BadRequestException(
          'One or more categories are invalid or deleted.',
        );
      }
    }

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

        ...(categoryIds !== undefined && {
          productCategories: {
            deleteMany: {},
            create: categoryIds.map((categoryId) => ({
              category: {
                connect: { id: categoryId },
              },
            })),
          },
        }),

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

  async setDefaultImage(productId: string, imageId: string) {
    const product = await this.prismaService.products.findFirst({
      where: {
        id: productId,
        deletedAt: null,
      },
      include: {
        images: {
          where: {
            id: imageId,
          },
        },
      },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    if (product.images.length === 0) {
      throw new NotFoundException('Product image not found');
    }

    await this.prismaService.$transaction([
      this.prismaService.productImages.updateMany({
        where: {
          productId,
          isDefault: true,
        },
        data: {
          isDefault: false,
        },
      }),

      this.prismaService.productImages.update({
        where: {
          id: imageId,
        },
        data: {
          isDefault: true,
        },
      }),
    ]);

    return this.prismaService.productImages.findUnique({
      where: {
        id: imageId,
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

  async removeImage(productId: string, imageId: string) {
    const product = await this.prismaService.products.findFirst({
      where: {
        id: productId,
        deletedAt: null,
      },
      include: {
        images: {
          orderBy: {
            sortOrder: 'asc',
          },
        },
      },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    const image = product.images.find((item) => item.id === imageId);

    if (!image) {
      throw new NotFoundException('Product image not found');
    }

    if (product.isPublished && product.images.length === 1) {
      throw new BadRequestException(
        'Cannot delete the last image of a published product.',
      );
    }

    // Delete image from Cloudinary
    await this.cloudinaryService.deleteImage(image.publicId);

    // Delete image from PostgreSQL
    await this.prismaService.productImages.delete({
      where: {
        id: imageId,
      },
    });

    // If the deleted image was the default, assign another image as default
    if (image.isDefault && product.images.length > 1) {
      const nextDefaultImage = product.images.find(
        (item) => item.id !== imageId,
      );

      if (nextDefaultImage) {
        await this.prismaService.productImages.update({
          where: {
            id: nextDefaultImage.id,
          },
          data: {
            isDefault: true,
          },
        });
      }
    }

    return {
      message: 'Product image deleted successfully',
    };
  }

  async reorderImages(
    productId: string,
    reorderProductImagesDto: ReorderProductImagesDto,
  ) {
    const { imageIds } = reorderProductImagesDto;

    return this.prismaService.$transaction(async (tx) => {
      const product = await tx.products.findFirst({
        where: {
          id: productId,
          deletedAt: null,
        },
        include: {
          images: {
            select: {
              id: true,
            },
          },
        },
      });

      if (!product) {
        throw new NotFoundException('Product not found');
      }

      // Check for duplicate image IDs
      if (new Set(imageIds).size !== imageIds.length) {
        throw new BadRequestException('Duplicate image IDs are not allowed.');
      }

      // Check whether all product images are included
      const productImageIds = product.images.map((image) => image.id);

      if (
        imageIds.length !== productImageIds.length ||
        !imageIds.every((id) => productImageIds.includes(id))
      ) {
        throw new BadRequestException(
          'Please provide all image IDs belonging to this product.',
        );
      }

      // Update image ordering
      for (const [index, imageId] of imageIds.entries()) {
        await tx.productImages.update({
          where: {
            id: imageId,
          },
          data: {
            sortOrder: index,
          },
        });
      }

      // Return updated images
      return tx.productImages.findMany({
        where: {
          productId,
        },
        orderBy: {
          sortOrder: 'asc',
        },
      });
    });
  }

  async findAll(paginationQueryDto: PaginationQueryDto) {
    const { page, limit, search, featured, sortBy, sortOrder, category } =
      paginationQueryDto;

    const skip = (page - 1) * limit;
    const orderBy = {
      [sortBy]: sortOrder,
    };
    const where = {
      deletedAt: null,
      isPublished: true,

      ...(search?.trim()
        ? {
            name: {
              contains: search.trim(),
              mode: 'insensitive' as const,
            },
          }
        : {}),

      ...(featured !== undefined ? { featured } : {}),

      ...(category
        ? {
            productCategories: {
              some: {
                category: {
                  slug: category,
                  deletedAt: null,
                },
              },
            },
          }
        : {}),
    };

    const [products, total] = await this.prismaService.$transaction([
      this.prismaService.products.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        select: {
          id: true,
          name: true,
          slug: true,
          price: true,
          description: true,
          featured: true,

          productCategories: {
            where: {
              category: {
                deletedAt: null,
              },
            },
            select: {
              category: {
                select: {
                  id: true,
                  name: true,
                  slug: true,
                },
              },
            },
          },

          images: {
            where: {
              isDefault: true,
            },
            select: {
              secureUrl: true,
              altText: true,
            },
            take: 1,
          },
          createdAt: true,
        },
      }),

      this.prismaService.products.count({ where }),
    ]);

    return {
      data: products,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(slug: string) {
    const product = await this.prismaService.products.findFirst({
      where: {
        slug,
        deletedAt: null,
        isPublished: true,
      },
      select: {
        id: true,
        name: true,
        slug: true,
        price: true,
        description: true,
        featured: true,

        productCategories: {
          where: {
            category: {
              deletedAt: null,
            },
          },
          select: {
            category: {
              select: {
                id: true,
                name: true,
                slug: true,
              },
            },
          },
        },

        images: {
          orderBy: {
            sortOrder: 'asc',
          },
          select: {
            id: true,
            secureUrl: true,
            altText: true,
            sortOrder: true,
            isDefault: true,
          },
        },
        createdAt: true,
      },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }
}
