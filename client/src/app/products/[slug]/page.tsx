import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Navbar from "@/components/Navbar";
import { getProductBySlug } from "@/lib/api";
import ProductImageGallery from "@/components/ProductImageGallery";
import Breadcrumbs from "@/components/BreadCrumbs";
import RelatedProducts from "@/components/RelatedProducts";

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

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Collections", href: "/collections" },
            { label: product.name },
          ]}
        />

        {/* Back Navigation */}
        <Link
          href="/collections"
          className="inline-block text-[10px] font-medium uppercase tracking-[0.25em] text-[#77752f] transition hover:text-[#c5ac63]"
        >
          ← Back to Collections
        </Link>

        <div className="mt-12 grid items-center gap-12 md:mt-16 md:grid-cols-2 md:gap-20">
          {/* Product Image Gallery */}
          <ProductImageGallery
            images={product.images}
            productName={product.name}
          />

          {/* Product Information */}
          <div className="flex flex-col py-4 md:py-10">
            <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-[#77752f]">
              The Obren Collection
            </p>

            <h1 className="mt-6 font-serif text-5xl font-normal tracking-wide text-[#29251f] md:text-6xl lg:text-7xl">
              {product.name}
            </h1>

            {/* Product Categories */}
            {product.productCategories.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {product.productCategories.map(({ category }) => (
                  <Link
                    key={category.id}
                    href={`/collections?category=${encodeURIComponent(category.slug)}`}
                    scroll={false}
                    className="border border-[#c5ac63] px-3 py-2 text-[9px] font-medium uppercase tracking-[0.15em] text-[#77752f] transition duration-300 hover:bg-[#102c20] hover:text-[#f2eedf]"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            )}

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

        {product.productCategories.length > 0 && (
          <RelatedProducts
            productId={product.id}
            categorySlug={product.productCategories[0].category.slug}
          />
        )}
      </section>
    </main>
  );
}
