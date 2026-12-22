export type ProductImage = {
  id?: string;
  secureUrl: string;
  altText: string | null;
  sortOrder?: number;
  isDefault?: boolean;
};

export type ProductCategory = {
  category: {
    id: string;
    name: string;
    slug: string;
  };
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  price: string;
  description: string | null;
  featured: boolean;
  images: ProductImage[];
  productCategories: ProductCategory[];
  createdAt: string;
};

export type ProductCardProps = Pick<
  Product,
  "name" | "price" | "slug" | "images"
>;

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  createdAt: string;
};

export type AdminProduct = Product & {
  isPublished: boolean;
};

export type AdminProductsResponse = {
  data: AdminProduct[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};
