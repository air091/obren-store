"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProductImage } from "@/types/product";

type ProductImageGalleryProps = {
  images: ProductImage[];
  productName: string;
};

export default function ProductImageGallery({
  images,
  productName,
}: ProductImageGalleryProps) {
  const defaultIndex = images.findIndex((image) => image.isDefault);

  const [selectedIndex, setSelectedIndex] = useState(
    defaultIndex >= 0 ? defaultIndex : 0,
  );

  const selectedImage = images[selectedIndex];

  return (
    <div className="mx-auto w-full max-w-lg">
      {/* Main Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-transparent">
        {selectedImage && (
          <Image
            key={selectedImage.secureUrl}
            src={selectedImage.secureUrl}
            alt={selectedImage.altText ?? productName}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-6 drop-shadow-[0_20px_20px_rgba(41,37,31,0.12)] transition-opacity duration-300"
          />
        )}
      </div>

      {/* Image Thumbnails */}
      {images.length > 1 && (
        <div className="mt-6 flex justify-center gap-4">
          {images.map((image, index) => (
            <button
              key={image.id ?? image.secureUrl}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`View ${productName} image ${index + 1}`}
              aria-pressed={selectedIndex === index}
              className={`relative h-20 w-20 overflow-hidden border transition duration-300 ${
                selectedIndex === index
                  ? "border-[#c5ac63]"
                  : "border-transparent opacity-60 hover:border-[#b9ac7d] hover:opacity-100"
              }`}
            >
              <Image
                src={image.secureUrl}
                alt={image.altText ?? `${productName} thumbnail ${index + 1}`}
                fill
                sizes="80px"
                className="object-contain p-2"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
