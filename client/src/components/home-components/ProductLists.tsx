'use client';

import { productAPI } from '@/lib/api';
import { Product } from '@/types/product';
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

  return (
    <ul className="grid grid-cols-5">
      {loading ? (
        <p>Loading...</p>
      ) : (
        products.map((product) => (
          <li key={product.id}>
            <div className="border w-full max-w-[320px] h-full">
              {/* product image */}
              <div></div>
              {/* product details */}
              <div className="flex flex-col">
                <span>
                  <span>{product.name}</span>
                </span>
                <span>{product.description}</span>
              </div>
            </div>
          </li>
        ))
      )}
    </ul>
  );
}
