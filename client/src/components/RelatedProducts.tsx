import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/api";

type RelatedProductsProps = {
  productId: string;
  categorySlug: string;
};

export default async function RelatedProducts({
  productId,
  categorySlug,
}: RelatedProductsProps) {
  const { data: products } = await getProducts({
    category: categorySlug,
    limit: 4,
  });

  // Exclude the currently viewed product.
  const relatedProducts = products
    .filter((product) => product.id !== productId)
    .slice(0, 3);

  // Don't display the section if there are no related products.
  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <section className="mt-32 border-t border-[#ded7c5] pt-20">
      <div className="mb-2 text-center">
        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#77752f]">
          Discover More
        </p>

        <h2 className="mt-4 font-serif text-3xl font-normal tracking-wide text-[#29251f] md:text-4xl">
          You May Also Like
        </h2>

        <div className="mx-auto mt-6 h-px w-12 bg-[#c5ac63]" />
      </div>

      <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {relatedProducts.map((product) => (
          <ProductCard key={product.id} {...product} compact />
        ))}
      </div>
    </section>
  );
}
