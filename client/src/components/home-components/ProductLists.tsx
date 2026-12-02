'use client';

import { productAPI } from '@/lib/api';
import { Product } from '@/types/product';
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
        {products.map((p) => (
          <li key={p.id}>
            {/* card */}
            <div>
              <span>
                <span>{p.name}</span>
                <span>
                  {p.variants.map((variant) =>
                    variant.isDefault ? variant.price : null,
                  )}
                </span>
              </span>
              <p>{p.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
