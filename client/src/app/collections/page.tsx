import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/api";

export default async function CollectionPage() {
  const { data: products, meta } = await getProducts();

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
            className="pointer-events-none absolute -right-16 -top-12 -z-10 h-64 w-48 rotate-[25deg] text-[#77752f] opacity-[0.10] md:right-10 md:top-0 md:h-80 md:w-60"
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
          <div className="mb-12 flex items-center justify-between">
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#77752f]">
              Our Fragrances
            </p>

            <p className="text-xs tracking-wider text-[#71695e]">
              {meta.total} Fragrances
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
