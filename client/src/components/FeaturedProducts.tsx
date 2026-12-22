import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/api";

export default async function FeaturedProducts() {
  const { data: featuredProducts } = await getProducts({
    featured: true,
    limit: 3,
  });

  return (
    <section className="bg-[#f2eedf]">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        {/* Editorial Heading */}
        <div className="mb-16 text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-[#77752f]">
            The Obren Selection
          </p>

          <h2 className="mt-5 font-serif text-4xl font-normal tracking-wide text-[#29251f] md:text-5xl">
            Signature Fragrances
          </h2>

          <div className="mx-auto mt-7 h-px w-12 bg-[#c5ac63]" />

          <p className="mx-auto mt-7 max-w-md text-sm leading-7 text-[#71695e]">
            A curated selection of fragrances, each crafted to leave a lasting
            impression.
          </p>
        </div>

        {/* Featured Products */}
        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-sm text-[#82796d]">
            No featured fragrances available at the moment.
          </p>
        )}

        {/* View All */}
        <div className="mt-20 text-center">
          <Link
            href="/collections"
            className="inline-block border-b border-[#c5ac63] pb-2 text-xs font-medium uppercase tracking-[0.2em] text-[#67432f] transition hover:text-[#77752f]"
          >
            Explore All Fragrances
          </Link>
        </div>
      </div>
    </section>
  );
}
