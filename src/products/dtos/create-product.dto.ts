import { ProductStatus } from '../../generated/prisma/enums.js';

export class CreateProductDto {
  name: string;
  slug: string;
  description: string;
  status?: ProductStatus;
}
