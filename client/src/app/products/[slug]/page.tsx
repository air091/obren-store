import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Navbar from "@/components/Navbar";
import { products } from "@/data/products";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const product = products.find((product) => product.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <Link
          href="/collections"
          className="text-sm text-gray-500 hover:text-black"
        >
          ← Back to Collection
        </Link>

        <div className="mt-10 grid gap-12 md:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-sm font-medium uppercase tracking-wider text-gray-500">
              Obren Collection
            </p>

            <h1 className="mt-3 text-4xl font-bold">{product.name}</h1>

            <p className="mt-4 text-2xl font-semibold">
              ₱{product.price.toLocaleString("en-PH")}
            </p>

            <p className="mt-6 leading-relaxed text-gray-600">
              Discover a fragrance carefully selected to complement your style
              and make every moment memorable.
            </p>

            <Link
              href="/collections"
              className="mt-8 inline-block w-fit rounded-md bg-black px-8 py-3 font-medium text-white transition hover:bg-gray-800"
            >
              Explore More Products
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
