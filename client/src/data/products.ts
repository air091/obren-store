import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "1",
    name: "Oryn",
    price: "499",
    images: [
      {
        secureUrl: "/products/oryn-nobg.png",
        altText: "Oryn perfume",
      },
    ],
    slug: "oryn",
    featured: true,
    description:
      "A sophisticated aquatic masterpiece blending cool marine notes with warm, sun-kissed woods.",
    productCategories: [],
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Sorin",
    price: "399",
    images: [
      { secureUrl: "/products/sorin-nobg.png", altText: "Sorin perfume" },
    ],
    slug: "sorin",
    featured: true,
    description:
      "A refreshing and crisp blend of citrus and green tea that is light and easy. The vibe: Clean, light, easy-going",
    productCategories: [],
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    name: "Velour",
    price: "599",
    images: [
      { secureUrl: "/products/velour-nobg.png", altText: "Velour perfume" },
    ],
    slug: "velour",
    featured: false,
    description:
      "A crisp blend of mint and green apple with a warm, sweet finish that leaves a bold, head-turning impression. The vibe: Bold, strong, attractive",
    productCategories: [],
    createdAt: new Date().toISOString(),
  },
];
