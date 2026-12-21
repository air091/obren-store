import Image from "next/image";
import Link from "next/link";

type ProductCardProps = {
  name: string;
  price: number;
  image: string;
  slug: string;
};

export default function ProductCard({
  name,
  price,
  image,
  slug,
}: ProductCardProps) {
  return (
    <div className="group">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="mt-4">
        <h3 className="font-semibold">{name}</h3>

        <p className="mt-1 text-gray-600">₱{price.toLocaleString("en-PH")}</p>

        <Link
          href={`/products/${slug}`}
          className="mt-4 inline-block text-sm font-medium underline underline-offset-4 hover:text-gray-500"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
