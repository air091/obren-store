import type { ProductCardProps } from "@/types/product";
import Image from "next/image";
import Link from "next/link";

type Props = ProductCardProps & {
  compact?: boolean;
  largeImage?: boolean;
};

export default function ProductCard({
  name,
  price,
  images,
  slug,
  compact = false,
  largeImage = false,
}: Props) {
  const defaultImage = images?.[0];

  return (
    <article className="group">
      {/* Product Image */}
      <Link
        href={`/products/${slug}`}
        className={`relative block overflow-hidden bg-transparent ${
          compact ? "aspect-4/3" : "aspect-4/5"
        }`}
        aria-label={`View ${name} details`}
      >
        {defaultImage && (
          <Image
            src={defaultImage.secureUrl}
            alt={defaultImage.altText ?? name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-contain drop-shadow-[0_18px_18px_rgba(41,37,31,0.12)] transition-transform duration-700 ease-out group-hover:scale-105 ${
              largeImage ? "p-2 sm:p-3" : compact ? "p-8 sm:p-10" : "p-6"
            }`}
          />
        )}
      </Link>

      {/* Product Information */}
      <div className={`${compact ? "mt-3" : "mt-6"} text-center`}>
        <h3
          className={`font-serif font-normal tracking-wide text-[#29251f] ${
            compact ? "text-base" : "text-2xl"
          }`}
        >
          {name}
        </h3>

        <p className="mt-2 text-sm tracking-wider text-[#77752f]">
          ₱{Number(price).toLocaleString("en-PH")}
        </p>

        <Link
          href={`/products/${slug}`}
          className={`inline-block border-b border-[#c5ac63] pb-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#67432f] transition hover:text-[#77752f] ${
            compact ? "mt-2" : "mt-5"
          }`}
        >
          View {name} details
        </Link>
      </div>
    </article>
  );
}
