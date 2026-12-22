"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function ProductSort() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const sortBy = searchParams.get("sortBy") ?? "createdAt";
  const sortOrder = searchParams.get("sortOrder") ?? "desc";

  const currentValue = `${sortBy}-${sortOrder}`;

  function handleSortChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value === "newest") {
      params.delete("sortBy");
      params.delete("sortOrder");
    } else {
      const [newSortBy, newSortOrder] = value.split("-");
      params.set("sortBy", newSortBy);
      params.set("sortOrder", newSortOrder);
    }

    // Start from the first page after changing sorting.
    params.delete("page");

    const queryString = params.toString();

    router.push(`/collections${queryString ? `?${queryString}` : ""}`, {
      scroll: false,
    });
  }

  return (
    <div className="flex items-center gap-3">
      <label
        htmlFor="product-sort"
        className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#77752f]"
      >
        Sort By
      </label>

      <select
        id="product-sort"
        value={currentValue}
        onChange={(event) => handleSortChange(event.target.value)}
        className="border border-[#ded7c5] bg-transparent px-3 py-2 text-xs text-[#29251f] outline-none transition-colors focus:border-[#c5ac63]"
      >
        <option value="newest">Newest</option>
        <option value="name-asc">Name: A to Z</option>
        <option value="name-desc">Name: Z to A</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>
    </div>
  );
}
