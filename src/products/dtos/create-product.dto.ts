import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { Category } from '../../generated/prisma/enums.js';

export class CreateProductDto {
  // product
  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  name: string;

  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  slug: string;

  @IsString()
  @IsOptional()
  description?: string;

  // variant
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

  @IsEnum(Category)
  @IsOptional()
  category?: Category;

  @IsNumber()
  @IsOptional()
  @Transform(({ value }) =>
    value !== undefined && value !== null && value !== ''
      ? Number(value)
      : value,
  )
  comparedAtPrice?: number;

  @IsNumber()
  @IsNotEmpty()
  stockQuantity: number;

  @IsBoolean()
  @IsOptional()
  isDefault?: boolean;
}
