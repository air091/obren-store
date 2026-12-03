export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  createdById: string;
  updatedById?: string;
  variants: ProductVariant[];
  images: ProductImage[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}

interface ProductVariant {
  id: string;
  productId: string;
  sku: string;
  title?: string;
  size?: string;
  price: number;
  comparedAtPrice?: string;
  stockQuantity: number;
  isDefault: boolean;
  images?: ProductImage[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

interface ProductImage {
  id: string;
  productId: string;
  cloudinaryPublicId: string;
  link: string;
  altText?: string;
  sortOrder: number;
  isPrimary: boolean;
  createdAt: Date;
  updatedAt: Date;
}
