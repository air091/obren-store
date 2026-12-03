'use client';

import { productAPI } from '@/lib/api';
import { Product } from '@/types/product';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function ProductLists() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    productAPI
      .findAll()
      .then((data) => setProducts(data))
      .catch((err: unknown) =>
        setError(
          err instanceof Error ? err.message : 'Failed to load products',
        ),
      )
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul className="flex gap-2">
      {products.map((product) => {
        const primaryImage = product.images?.find(
          (image) => image.isPrimary ?? null,
        );

        const defaultVariant = product.variants?.find(
          (variant) => variant.isDefault ?? null,
        );

        return (
          <li key={product.id}>
            <div className="border w-full max-w-[240px] h-full rounded-2xl">
              {/* product image */}
              <div>
                {primaryImage?.link ? (
                  <Image
                    src={primaryImage.link}
                    alt={primaryImage.altText ?? product.name}
                    width={240}
                    height={240}
                    className="rounded-t-2xl"
                  />
                ) : (
                  <p>No image</p>
                )}
              </div>
              {/* product details */}
              <div className="flex flex-col p-2">
                <span className="flex justify-between">
                  <span className="font-bold">
                    {product.name.charAt(0).toUpperCase() +
                      product.name.slice(1)}
                  </span>
                  <span className="font-bold text-lg">
                    <span className="text-xs">PHP</span>
                    {defaultVariant?.price}
                  </span>
                </span>
                <span
                  className="line-clamp-2 text-sm text-gray-600"
                  style={{
                    WebkitMaskImage:
                      'linear-gradient(to bottom, #000 0 50%, transparent 50%), linear-gradient(to right, #000 50%, transparent 100%)',
                    WebkitMaskSize: '100% 100%',
                    WebkitMaskRepeat: 'no-repeat',
                    maskImage:
                      'linear-gradient(to bottom, #000 0 50%, transparent 50%), linear-gradient(to right, #000 50%, transparent 100%)',
                    maskSize: '100% 100%',
                    maskRepeat: 'no-repeat',
                  }}
                >
                  {product.description}
                </span>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
