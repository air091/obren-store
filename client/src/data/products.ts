import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: 1,
    name: "Midnight Essence",
    price: 1299,
    image: "/products/midnight-essence.jpg",
    slug: "midnight-essence",
    featured: true,
    description:
      "A sophisticated fragrance with a warm and captivating character, perfect for evening occasions.",
  },
  {
    id: 2,
    name: "Ocean Breeze",
    price: 1499,
    image: "/products/ocean-breeze.jpg",
    slug: "ocean-breeze",
    featured: true,
    description:
      "A sophisticated fragrance with a warm and captivating character, perfect for evening occasions.",
  },
  {
    id: 3,
    name: "Velvet Bloom",
    price: 1199,
    image: "/products/velvet-bloom.jpg",
    slug: "velvet-bloom",
    featured: false,
    description:
      "A sophisticated fragrance with a warm and captivating character, perfect for evening occasions.",
  },
];
