import Image from "next/image";
import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Midnight Essence",
    price: 1299,
    image: "/products/midnight-essence.jpg",
    slug: "midnight-essence",
  },
  {
    id: 2,
    name: "Ocean Breeze",
    price: 1499,
    image: "/products/ocean-breeze.jpg",
    slug: "ocean-breeze",
  },
  {
    id: 3,
    name: "Velvet Bloom",
    price: 1199,
    image: "/products/velvet-bloom.jpg",
    slug: "velvet-bloom",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-gray-500">
            Our Selection
          </p>

          <h2 className="mt-2 text-3xl font-bold">Featured Products</h2>
        </div>

        <Link
          href="/collections"
          className="text-sm font-medium underline underline-offset-4 hover:text-gray-500"
        >
          View All
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div key={product.id} className="group">
            <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover transition duration-300 group-hover:scale-105"
              />
            </div>

            <div className="mt-4">
              <h3 className="font-semibold">{product.name}</h3>

              <p className="mt-1 text-gray-600">
                ₱{product.price.toLocaleString("en-PH")}
              </p>

              <Link
                href={`/products/${product.slug}`}
                className="mt-4 inline-block text-sm font-medium underline underline-offset-4 hover:text-gray-500"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
