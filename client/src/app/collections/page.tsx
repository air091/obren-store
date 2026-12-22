import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import ProductSearch from "@/components/ProductSearch";
import ProductSort from "@/components/ProductSort";
import { getCategories, getProducts } from "@/lib/api";
import Link from "next/link";

type CollectionPageProps = {
  searchParams: Promise<{
    category?: string;
    page?: string;
    sortBy?: "name" | "price" | "createdAt";
    sortOrder?: "asc" | "desc";
    search?: string;
  }>;
};

export default async function CollectionPage({
  searchParams,
}: CollectionPageProps) {
  const { category, page, sortBy, sortOrder, search } = await searchParams;

  const parsedPage = Number(page);

  const currentPage =
    Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const [categories, { data: products, meta }] = await Promise.all([
    getCategories(),
    getProducts({
      category,
      page: currentPage,
      limit: 9,
      sortBy,
      sortOrder,
      search,
    }),
  ]);

  return (
    <main className="min-h-screen bg-[#f2eedf] text-[#29251f]">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        {/* Editorial Page Introduction */}
        <div className="relative isolate mb-20 overflow-hidden py-8 text-center">
          {/* Faint Botanical Decoration */}
          <svg
            viewBox="0 0 300 400"
            fill="none"
            className="pointer-events-none absolute -right-16 -top-12 -z-10 h-64 w-48 rotate-25 text-[#77752f] opacity-[0.10] md:right-10 md:top-0 md:h-80 md:w-60"
            aria-hidden="true"
          >
            <path
              d="M30 380 Q100 260 140 180 Q180 100 250 20"
              stroke="currentColor"
              strokeWidth="2"
            />

            <g fill="currentColor">
              <path d="M115 230 C55 225 45 175 50 145 C95 150 125 180 115 230Z" />
              <path d="M125 205 C130 150 175 125 205 125 C200 170 170 205 125 205Z" />
              <path d="M155 145 C100 125 100 80 110 55 C150 70 170 105 155 145Z" />
              <path d="M175 110 C180 65 220 40 245 45 C240 85 210 115 175 110Z" />
              <path d="M85 285 C35 270 20 235 25 205 C65 215 95 245 85 285Z" />
            </g>
          </svg>

          <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-[#77752f]">
            Discover Obren
          </p>

          <h1 className="mt-5 font-serif text-4xl font-normal tracking-wide text-[#29251f] md:text-6xl">
            The Collection
          </h1>

          <div className="mx-auto mt-7 h-px w-12 bg-[#c5ac63]" />

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-[#71695e]">
            Discover fragrances carefully selected to complement your style,
            express your individuality, and make every moment memorable.
          </p>
        </div>

        {/* Product Collection */}
        <div className="border-t border-[#ded7c5] pt-10">
          {/* Collection Header */}
          <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            {/* Collection Label and Count */}
            <div className="flex items-center justify-between sm:justify-start sm:gap-8">
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#77752f]">
                Our Fragrances
              </p>

              <p className="text-xs tracking-wider text-[#71695e]">
                {meta.total} Fragrances
              </p>
            </div>

            {/* Search and Sort */}
            <div className="w-full flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-end sm:gap-5">
              <div className="w-full flex justify-end">
                <ProductSearch />
              </div>

              <div className="flex justify-end">
                <ProductSort />
              </div>
            </div>
          </div>

          {/* Category Filters */}
          <div className="mb-12 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/collections"
              scroll={false}
              aria-current={!category ? "page" : undefined}
              className={`border px-5 py-3 text-[10px] font-medium uppercase tracking-[0.15em] transition duration-300 ${
                !category
                  ? "border-[#102c20] bg-[#102c20] text-[#f2eedf]"
                  : "border-[#c5ac63] text-[#67432f] hover:bg-[#102c20] hover:text-[#f2eedf]"
              }`}
            >
              All Fragrances
            </Link>

            {categories.map((item) => {
              const isActive = category === item.slug;

              return (
                <Link
                  key={item.id}
                  href={`/collections?category=${encodeURIComponent(item.slug)}`}
                  scroll={false}
                  aria-current={isActive ? "page" : undefined}
                  className={`border px-5 py-3 text-[10px] font-medium uppercase tracking-[0.15em] transition duration-300 ${
                    isActive
                      ? "border-[#102c20] bg-[#102c20] text-[#f2eedf]"
                      : "border-[#c5ac63] text-[#67432f] hover:bg-[#102c20] hover:text-[#f2eedf]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Product Grid */}
          {products.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-8 sm:gap-y-16 lg:grid-cols-3 lg:gap-x-10">
              {products.map((product) => (
                <ProductCard key={product.id} {...product} largeImage />
              ))}
            </div>
          ) : (
            <div className="py-24 text-center">
              <p className="font-serif text-2xl text-[#29251f]">
                No fragrances found.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#71695e]">
                There are currently no fragrances in this collection. Please
                explore our other collections.
              </p>

              <Link
                href="/collections"
                scroll={false}
                className="mt-8 inline-block border border-[#102c20] bg-[#102c20] px-7 py-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#f2eedf] transition duration-300 hover:bg-transparent hover:text-[#102c20]"
              >
                View All Fragrances
              </Link>
            </div>
          )}

          {/* Pagination */}
          {meta.totalPages > 1 && (
            <div className="mt-20 flex items-center justify-center gap-8 border-t border-[#ded7c5] pt-8">
              {/* Previous */}
              {currentPage > 1 ? (
                <Link
                  href={`/collections?${new URLSearchParams({
                    ...(category ? { category } : {}),
                    page: String(currentPage - 1),
                  }).toString()}`}
                  className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#67432f] transition-colors hover:text-[#77752f]"
                >
                  ← Previous
                </Link>
              ) : (
                <span className="cursor-not-allowed text-[10px] uppercase tracking-[0.2em] text-[#b9ac7d]">
                  ← Previous
                </span>
              )}

              {/* Page Indicator */}
              <p className="text-xs tracking-wider text-[#71695e]">
                Page {meta.page} of {meta.totalPages}
              </p>

              {/* Next */}
              {currentPage < meta.totalPages ? (
                <Link
                  href={`/collections?${new URLSearchParams({
                    ...(category ? { category } : {}),
                    page: String(currentPage + 1),
                  }).toString()}`}
                  className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#67432f] transition-colors hover:text-[#77752f]"
                >
                  Next →
                </Link>
              ) : (
                <span className="cursor-not-allowed text-[10px] uppercase tracking-[0.2em] text-[#b9ac7d]">
                  Next →
                </span>
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
