import type { ProductCardProps } from "@/types/product";
import Image from "next/image";
import Link from "next/link";

export default function ProductCard({
  name,
  price,
  images,
  slug,
}: ProductCardProps) {
  const defaultImage = images?.[0];

  return (
    <article className="group">
      {/* Product Image */}
      <Link
        href={`/products/${slug}`}
        className="relative block aspect-[4/5] overflow-hidden bg-transparent"
        aria-label={`View ${name} details`}
      >
        {defaultImage && (
          <Image
            src={defaultImage.secureUrl}
            alt={defaultImage.altText ?? name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-6 drop-shadow-[0_18px_18px_rgba(41,37,31,0.12)] transition-transform duration-700 ease-out group-hover:scale-105"
          />
        )}
      </Link>

      {/* Product Information */}
      <div className="mt-6 text-center">
        <h3 className="font-serif text-2xl font-normal tracking-wide text-[#29251f]">
          {name}
        </h3>

        <p className="mt-2 text-sm tracking-wider text-[#77752f]">
          ₱{Number(price).toLocaleString("en-PH")}
        </p>

        <Link
          href={`/products/${slug}`}
          className="mt-5 inline-block border-b border-[#c5ac63] pb-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#67432f] transition hover:text-[#77752f]"
        >
          Discover Fragrance
        </Link>
      </div>
    </article>
  );
}
