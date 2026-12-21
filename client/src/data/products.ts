import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: 1,
    name: "Oryn",
    price: 499,
    image: "/products/oryn-nobg.png",
    slug: "oryn",
    featured: true,
    description:
      "A sophisticated aquatic masterpiece blending cool marine notes with warm, sun-kissed woods. The vibe: Classic, Masculine, Pure",
  },
  {
    id: 2,
    name: "Sorin",
    price: 399,
    image: "/products/sorin-nobg.png",
    slug: "sorin",
    featured: true,
    description:
      "A refreshing and crisp blend of citrus and green tea that is light and easy. The vibe: Clean, light, easy-going",
  },
  {
    id: 3,
    name: "Velour",
    price: 599,
    image: "/products/velour-nobg.png",
    slug: "velour",
    featured: false,
    description:
      "A crisp blend of mint and green apple with a warm, sweet finish that leaves a bold, head-turning impression. The vibe: Bold, strong, attractive",
  },
];
