import { products } from "@/components/FeaturedProducts";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";

export default function CollectionPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-12">
          <p className="text-sm font-medium uppercase tracking-wider text-gray-500">
            Explore Obren
          </p>

          <h1 className="mt-2 text-4xl font-bold">Our Collections</h1>

          <p className="mt-4 max-w-xl text-gray-600">
            Discover fragrances selected to complement your style and make every
            moment memorable.
          </p>
        </div>

        <div className="border-t border-gray-200 pt-8">
          <p className="text-gray-500">
            Our fragrance collection will appear here.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>
    </main>
  );
}
