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

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <Link
          href="/collections"
          className="text-sm text-gray-500 transition hover:text-black"
        >
          ← Back to Collections
        </Link>

        <div className="mt-8 grid items-center gap-12 md:grid-cols-2 md:gap-16">
          {/* Product Image */}
          <div className="relative aspect-square overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              className="object-cover transition duration-500 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-500">
              Obren Collection
            </p>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              {product.name}
            </h1>

            <p className="mt-5 text-2xl font-medium">
              ₱{product.price.toLocaleString("en-PH")}
            </p>

            <div className="my-8 h-px w-full bg-gray-200" />

            <h2 className="text-sm font-semibold uppercase tracking-wider">
              Product Description
            </h2>

            <p className="mt-3 max-w-lg leading-8 text-gray-600">
              {product.description}
            </p>

            <Link
              href="/collections"
              className="mt-10 inline-flex w-fit items-center justify-center rounded-md bg-black px-8 py-3.5 text-sm font-medium text-white transition hover:bg-gray-800"
            >
              Explore More Products
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
