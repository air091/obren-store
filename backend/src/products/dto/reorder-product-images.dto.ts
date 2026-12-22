import { IsArray, IsNotEmpty, IsString, ArrayNotEmpty } from 'class-validator';

export class ReorderProductImagesDto {
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  imageIds: string[];
}
