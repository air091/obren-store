'use client';

import { productAPI } from '@/lib/api';
import { Product } from '@/types/product';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function ProductLists() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    productAPI
      .findAll()
      .then((data) => {
        setProducts(data);
        console.log(data);
      })
      .catch((err: Error & { status?: number }) => {
        if (err.status === 404) console.log('Products were not found');
        else console.log(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      Products
      <ul>
        {products.map((p) => {
          const defaultVariant = p.variants.find(
            (variant) => variant.isDefault,
          );

          const primaryImage = defaultVariant?.images?.find(
            (img) => img.isPrimary,
          );
          return (
            <li key={p.id}>
              <div className="w-full max-w-[320px]">
                {/* product image */}
                <div>
                  {primaryImage && (
                    <Image
                      src={primaryImage?.link}
                      alt={primaryImage?.altText ?? p.name}
                      width={420}
                      height={420}
                      loading="eager"
                      className="w-auto h-auto"
                    />
                  )}
                </div>

                {/* product summary */}
                <div>
                  <span className="flex items-center justify-between">
                    <span>{p.name}</span>
                    <span>{defaultVariant?.price}</span>
                  </span>
                  <p>{p.description}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
