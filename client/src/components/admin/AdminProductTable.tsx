"use client";

import { useEffect, useState } from "react";
import { getAdminProducts } from "@/lib/auth";
import type { AdminProduct } from "@/types/product";

export default function AdminProductsTable() {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await getAdminProducts();
        setProducts(response.data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load products.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  if (loading) {
    return (
      <div className="rounded-xl border border-[#ded7c5] bg-[#faf8f1] px-5 py-12 text-center text-sm text-[#71695e]">
        Loading products...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-[#faf8f1] px-5 py-12 text-center text-sm text-red-700">
        {error}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#ded7c5] bg-[#faf8f1]">
      <div className="border-b border-[#ded7c5] px-5 py-4">
        <h3 className="font-serif text-xl text-[#102c20]">All Products</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-[#ded7c5] bg-[#f2eedf]/60">
            <tr className="text-[10px] uppercase tracking-[0.15em] text-[#77752f]">
              <th className="px-5 py-4 font-medium">Product</th>
              <th className="px-5 py-4 font-medium">Price</th>
              <th className="px-5 py-4 font-medium">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#ded7c5]">
            {products.length === 0 ? (
              <tr>
                <td
                  colSpan={3}
                  className="px-5 py-12 text-center text-sm text-[#71695e]"
                >
                  No products found.
                </td>
              </tr>
            ) : (
              products.map((product) => {
                const image =
                  product.images.find((item) => item.isDefault) ??
                  product.images[0];

                return (
                  <tr
                    key={product.id}
                    className="transition hover:bg-[#f2eedf]/50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#f2eedf]">
                          {image ? (
                            <img
                              src={image.secureUrl}
                              alt={image.altText ?? product.name}
                              className="h-full w-full object-contain p-1"
                            />
                          ) : (
                            <span className="text-[9px] text-[#71695e]">
                              No image
                            </span>
                          )}
                        </div>

                        <div>
                          <p className="font-serif text-base text-[#102c20]">
                            {product.name}
                          </p>
                          <p className="mt-1 text-xs text-[#71695e]">
                            {product.slug}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-[#29251f]">
                      {product.price}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] uppercase tracking-wider ${
                          product.isPublished
                            ? "bg-[#e4eadf] text-[#315b3e]"
                            : "bg-[#eee8d9] text-[#806b3c]"
                        }`}
                      >
                        {product.isPublished ? "Published" : "Draft"}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
