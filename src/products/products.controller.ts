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
import { FilesInterceptor } from '@nestjs/platform-express';
import { UserRole } from '../generated/prisma/enums.js';
import { ProductVariantsService } from '../product-variants/product-variants.service.js';
import { CreateVariantDto } from '../product-variants/dtos/create-variant.dto.js';
import { UpdateVariantDto } from '../product-variants/dtos/update-variant.dto.js';

@Controller('api/products')
export class ProductsController {
  constructor(
    private readonly productsService: ProductsService,
    private readonly variantsService: ProductVariantsService,
  ) {}

  @Post('admin')
  @Roles(UserRole.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  create(
    @Body() createProductDto: CreateProductDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.productsService.create(createProductDto, user.id);
  }

  @Post(':productId/variants/admin')
  @Roles(UserRole.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  createVariant(
    @Param('productId') productId: string,
    @Body() createProductVariantDto: CreateVariantDto,
  ) {
    return this.variantsService.create(productId, createProductVariantDto);
  }

  @Get('admin')
  @Roles(UserRole.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  findAll() {
    return this.productsService.findAll();
  }

  @Get()
  findAllAvailable() {
    return this.productsService.findAllAvailable();
  }

  @Get(':id/admin')
  @Roles(UserRole.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(id);
  }

  @Get(':id')
  findOneAvailable(@Param('id') id: string) {
    return this.productsService.findOneAvailable(id);
  }

  @Patch(':id/admin')
  @Roles(UserRole.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  updateProduct(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.productsService.updateProduct(id, updateProductDto, user.id);
  }

  @Patch(':productId/variants/:variantId/admin')
  @Roles(UserRole.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  updateProductVariant(
    @Param('productId') productId: string,
    @Param('variantId') variantId: string,
    @Body() updateVariantDto: UpdateVariantDto,
  ) {
    return this.variantsService.update(productId, variantId, updateVariantDto);
  }

  @Patch(':productId/variants/:variantId/set-variant/admin')
  @Roles(UserRole.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  setDefaultVariant(
    @Param('productId') productId: string,
    @Param('variantId') variantId: string,
  ) {
    return this.variantsService.setDefault(productId, variantId);
  }

  @Patch(':productId/soft-delete/admin')
  @Roles(UserRole.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  softDeleteProduct(
    @Param('productId') productId: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.productsService.softDelete(productId, user.id);
  }

  @Patch(':productId/variants/:variantId/soft-delete/admin')
  @Roles(UserRole.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  softDeleteProductVariant(
    @Param('productId') productId: string,
    @Param('variantId') variantId: string,
  ) {
    return this.variantsService.softDelete(productId, variantId);
  }

  @Post(':productId/variants/:variantId/images/admin')
  @Roles(UserRole.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @UseInterceptors(FilesInterceptor('files', 5))
  async uploadProductImages(
    @Param('productId') productId: string,
    @Param('variantId') variantId: string,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    return this.productsService.uploadProductImages(productId, files);
  }
}
