import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { CreateProductDto } from './dtos/create-product.dto.js';
import {
  type AuthenticatedUser,
  CurrentUser,
} from '../auth/decorators/current-user.decorator.js';
import { UpdateProductDto } from './dtos/update-product.dto.js';
import { UpdateVariantDto } from './dtos/update-variant.dto.js';
import { CreateProductVariantDto } from '../product-variants/dtos/create-variant.dto.js';
import { FilesInterceptor } from '@nestjs/platform-express';
import { CloudinaryService } from '../cloudinary/cloudinary.service.js';
import { UserRole } from '../generated/prisma/enums.js';

@Controller('api/products')
export class ProductsController {
  constructor(
    private readonly productsService: ProductsService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  @Post()
  @Roles('ADMIN')
  @UseGuards(JwtAuthGuard, RolesGuard)
  create(
    @Body() createProductDto: CreateProductDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.productsService.create(createProductDto, user.id);
  }

  @Post(':productId/variants')
  @Roles('ADMIN')
  @UseGuards(JwtAuthGuard, RolesGuard)
  createVariant(
    @Param('productId') productId: string,
    @Body() createProductVariantDto: CreateProductVariantDto,
  ) {
    return this.productsService.createVariant(
      productId,
      createProductVariantDto,
    );
  }

  @Get('all')
  @Roles('ADMIN')
  @UseGuards(JwtAuthGuard, RolesGuard)
  findAll() {
    return this.productsService.findAll();
  }

  @Get()
  findAllAvailable() {
    return this.productsService.findAllAvailable();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  @Roles('ADMIN')
  @UseGuards(JwtAuthGuard, RolesGuard)
  updateProduct(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.productsService.updateProduct(id, updateProductDto, user.id);
  }

  @Patch(':productId/variants/:variantId')
  @Roles('ADMIN')
  @UseGuards(JwtAuthGuard, RolesGuard)
  updateProductVariant(
    @Param('productId') productId: string,
    @Param('variantId') variantId: string,
    @Body() updateVariantDto: UpdateVariantDto,
  ) {
    return this.productsService.updateProductVariant(
      productId,
      variantId,
      updateVariantDto,
    );
  }

  @Patch(':productId/variants/:variantId/set-variant')
  @Roles(UserRole.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  setPrimaryVariant(
    @Param('productId') productId: string,
    @Param('variantId') variantId: string,
  ) {
    return this.productsService.setPrimaryVariant(productId, variantId);
  }

  @Patch(':productId/soft-delete')
  @Roles('ADMIN')
  @UseGuards(JwtAuthGuard, RolesGuard)
  softDeleteProduct(
    @Param('productId') productId: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.productsService.softDeleteProduct(productId, user.id);
  }

  @Patch(':productId/variants/:variantId/soft-delete')
  @Roles('ADMIN')
  @UseGuards(JwtAuthGuard, RolesGuard)
  softDeleteProductVariant(
    @Param('productId') productId: string,
    @Param('variantId') variantId: string,
  ) {
    return this.productsService.softDeleteProductVariant(productId, variantId);
  }

  @Post(':productId/variants/:variantId/images')
  @Roles(UserRole.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @UseInterceptors(FilesInterceptor('files', 5))
  async uploadVariantImages(
    @Param('productId') productId: string,
    @Param('variantId') variantId: string,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    return this.productsService.uploadVariantImages(
      productId,
      variantId,
      files,
    );
  }
}
