import { IsNotEmpty, IsOptional, IsString, IsUrl } from 'class-validator';

export class UploadProductVariantImageDto {
  @IsUrl()
  @IsNotEmpty()
  url: string;

  @IsString()
  @IsOptional()
  altText?: string;
}
