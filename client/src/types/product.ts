export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  slug: string;
  featured: boolean;
  description: string;
};

export type ProductCardProps = Pick<
  Product,
  "name" | "price" | "image" | "slug"
>;
