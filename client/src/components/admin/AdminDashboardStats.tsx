"use client";

import { useEffect, useState } from "react";

type AdminStats = {
  totalProducts: number;
  publishedProducts: number;
  draftProducts: number;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function AdminDashboardStats() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchStats() {
      try {
        if (!API_BASE_URL) {
          throw new Error("API URL is not configured.");
        }

        const response = await fetch(`${API_BASE_URL}/products/admin/stats`, {
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error("Failed to load dashboard statistics.");
        }

        const data: AdminStats = await response.json();
        setStats(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      }
    }

    fetchStats();
  }, []);

  const statCards = [
    {
      label: "Total Products",
      value: stats?.totalProducts,
      description: "All products in your store",
    },
    {
      label: "Published",
      value: stats?.publishedProducts,
      description: "Currently visible products",
    },
    {
      label: "Drafts",
      value: stats?.draftProducts,
      description: "Unpublished products",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {statCards.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl border border-[#ded7c5] bg-[#faf8f1] p-5"
        >
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#77752f]">
            {stat.label}
          </p>

          <p className="mt-5 font-serif text-4xl text-[#102c20]">
            {stats ? stat.value : error ? "—" : "..."}
          </p>

          <p className="mt-3 text-xs text-[#71695e]">{stat.description}</p>
        </div>
      ))}

      {error && (
        <p className="text-xs text-red-700 sm:col-span-2 xl:col-span-3">
          {error}
        </p>
      )}
    </div>
  );
}
