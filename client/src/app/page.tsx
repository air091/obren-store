import Link from "next/link";
import Navbar from "@/components/Navbar";
import FeaturedProducts from "@/components/FeaturedProducts";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700">
            Discover Your Next Favorite Fragrance
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
            Find the Scent That Defines You.
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-gray-600">
            Explore our collections of fragrances, carefully selected to
            complement your personality and make every moment memorable.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/collections"
              className="rounded-md bg-black px-6 py-3 font-medium text-white transition hover:bg-gray-800"
            >
              Shop Collections
            </Link>

            <Link
              href="/about"
              className="rounded-md border border-gray-300 px-6 py-3 font-medium transition hover:bg-gray-100"
            >
              Learn More
            </Link>
          </div>
        </div>
        <FeaturedProducts />
      </section>
    </main>
  );
}
