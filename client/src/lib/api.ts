import "server-only";
import type { Category, Product } from "@/types/product";

const API_BASE_URL = process.env.API_BASE_URL;

type ProductsResponse = {
  data: Product[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

type GetProductsOptions = {
  featured?: boolean;
  limit?: number;
  page?: number;
  category?: string;
  sortBy?: "name" | "price" | "createdAt";
  sortOrder?: "asc" | "desc";
  search?: string;
};

export async function getProducts(
  options: GetProductsOptions = {},
): Promise<ProductsResponse> {
  if (!API_BASE_URL) {
    throw new Error("API_BASE_URL is not configured.");
  }

  const query = new URLSearchParams();

  if (options.featured !== undefined) {
    query.set("featured", String(options.featured));
  }

  if (options.limit !== undefined) {
    query.set("limit", String(options.limit));
  }

  if (options.page !== undefined) {
    query.set("page", String(options.page));
  }

  if (options.category !== undefined) {
    query.set("category", options.category);
  }

  if (options.sortBy !== undefined) {
    query.set("sortBy", options.sortBy);
  }

  if (options.sortOrder !== undefined) {
    query.set("sortOrder", options.sortOrder);
  }

  if (options.search !== undefined) {
    query.set("search", options.search);
  }

  const queryString = query.toString();
  const url = `${API_BASE_URL}/products${queryString ? `?${queryString}` : ""}`;

  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  return response.json();
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!API_BASE_URL) {
    throw new Error("API_BASE_URL is not configured.");
  }

  const response = await fetch(
    `${API_BASE_URL}/products/${encodeURIComponent(slug)}`,
    {
      cache: "no-store",
    },
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch product: ${response.status}`);
  }

  return response.json();
}

export async function getCategories(): Promise<Category[]> {
  if (!API_BASE_URL) {
    throw new Error("API_BASE_URL is not configured.");
  }

  const response = await fetch(`${API_BASE_URL}/categories`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch categories: ${response.status}`);
  }

  return response.json();
}
