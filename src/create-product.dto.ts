import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { ProductEvent } from '../../generated/prisma/client.js';

export class CreateProductDto {
  @IsEnum(ProductEvent)
  @IsNotEmpty()
  event: ProductEvent;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  title?: string;

  @IsString()
  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  size?: string;

  @IsNumber()
  @IsNotEmpty()
  @Transform(({ value }) =>
    value !== undefined && value !== null && value !== ''
      ? Number(value)
      : value,
  )
  price: number;

  @IsNumber()
  @IsOptional()
  @Transform(({ value }) =>
    value !== undefined && value !== null && value !== ''
      ? Number(value)
      : value,
  )
  comparedAtPrice?: number;

  @IsNumber()
  @IsNumber()
  stockQuantity: number;
}
