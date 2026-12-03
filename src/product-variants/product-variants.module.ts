import { Module } from '@nestjs/common';
import { ProductVariantsService } from './product-variants.service.js';

@Module({
  providers: [ProductVariantsService],
  exports: [ProductVariantsService],
})
export class ProductVariantsModule {}
