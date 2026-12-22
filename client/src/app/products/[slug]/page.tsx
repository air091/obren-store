import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Navbar from "@/components/Navbar";
import { getProductBySlug } from "@/lib/api";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const defaultImage =
    product.images.find((image) => image.isDefault) ?? product.images[0];

  return (
    <main className="min-h-screen bg-[#f2eedf] text-[#29251f]">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-20">
        {/* Back Navigation */}
        <Link
          href="/collections"
          className="inline-block text-[10px] font-medium uppercase tracking-[0.25em] text-[#77752f] transition hover:text-[#c5ac63]"
        >
          ← Back to Collections
        </Link>

        <div className="mt-12 grid items-center gap-12 md:mt-16 md:grid-cols-2 md:gap-20">
          {/* Product Image */}
          <div className="relative mx-auto aspect-[4/5] w-full max-w-lg overflow-hidden bg-transparent">
            {defaultImage && (
              <Image
                src={defaultImage.secureUrl}
                alt={defaultImage.altText ?? product.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain p-6 drop-shadow-[0_20px_20px_rgba(41,37,31,0.12)]"
              />
            )}
          </div>

          {/* Product Information */}
          <div className="flex flex-col py-4 md:py-10">
            <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-[#77752f]">
              The Obren Collection
            </p>

            <h1 className="mt-6 font-serif text-5xl font-normal tracking-wide text-[#29251f] md:text-6xl lg:text-7xl">
              {product.name}
            </h1>

            <div className="mt-8 h-px w-14 bg-[#c5ac63]" />

            <p className="mt-8 text-2xl font-light tracking-wide text-[#67432f]">
              ₱{Number(product.price).toLocaleString("en-PH")}
            </p>

            {/* Fragrance Description */}
            <div className="mt-10">
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#77752f]">
                The Fragrance
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-8 text-[#71695e]">
                {product.description ?? "Discover this fragrance from Obren."}
              </p>
            </div>

            {/* Call to Action */}
            <Link
              href="/collections"
              className="mt-12 inline-flex w-full items-center justify-center border border-[#c5ac63] bg-[#102c20] px-8 py-5 text-[10px] font-medium uppercase tracking-[0.25em] text-[#f2eedf] transition duration-300 hover:bg-[#77752f] sm:w-fit"
            >
              Explore the Collection
              <span className="ml-4">→</span>
            </Link>

            <p className="mt-10 text-[10px] uppercase tracking-[0.25em] text-[#77752f]">
              OBREN — A fragrance worth remembering.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
