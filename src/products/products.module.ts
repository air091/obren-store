import { Module } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { ProductsController } from './products.controller.js';
import { CloudinaryModule } from '../cloudinary/cloudinary.module.js';
import { ProductVariantsModule } from '../product-variants/product-variants.module.js';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService],
  imports: [CloudinaryModule, ProductVariantsModule],
})
export class ProductsModule {}
