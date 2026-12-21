import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: 1,
    name: "Oryn",
    price: 1299,
    image: "/products/oryn.jpg",
    slug: "oryn",
    featured: true,
    description:
      "A sophisticated aquatic masterpiece blending cool marine notes with warm, sun-kissed woods. The vibe: Classic, Masculine, Pure",
  },
  {
    id: 2,
    name: "Sorin",
    price: 1499,
    image: "/products/sorin.jpg",
    slug: "sorin",
    featured: true,
    description:
      "A refreshing and crisp blend of citrus and green tea that is light and easy. The vibe: Clean, light, easy-going",
  },
  {
    id: 3,
    name: "Velour",
    price: 1199,
    image: "/products/velour.jpg",
    slug: "velour",
    featured: false,
    description:
      "A crisp blend of mint and green apple with a warm, sweet finish that leaves a bold, head-turning impression. The vibe: Bold, strong, attractive",
  },
];
