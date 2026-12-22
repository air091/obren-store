import AdminProductsTable from "@/components/admin/AdminProductTable";
import Sidebar from "@/components/admin/Sidebar";
import Link from "next/link";

export default function AdminProductsPage() {
  return (
    <main className="min-h-screen bg-[#f2eedf] text-[#29251f]">
      <div className="flex min-h-screen">
        <Sidebar />

        <section className="min-w-0 flex-1">
          {/* Header */}
          <header className="flex items-center justify-between border-b border-[#ded7c5] bg-[#faf8f1]/70 px-6 py-6 sm:px-10">
            <div>
              <p className="text-[9px] uppercase tracking-[0.3em] text-[#77752f]">
                Store Management
              </p>
              <h2 className="mt-2 font-serif text-2xl text-[#102c20] sm:text-3xl">
                Products
              </h2>
            </div>

            <Link
              href="/admin/products/new"
              className="rounded-lg bg-[#102c20] px-4 py-3 text-xs uppercase tracking-wider text-[#f2eedf] transition hover:bg-[#1b4431]"
            >
              + Add Product
            </Link>
          </header>

          {/* Content */}
          <div className="px-6 py-7 sm:px-8">
            <p className="mb-8 text-sm text-[#71695e]">
              Manage your perfume products and their visibility in the store.
            </p>

            {/* Product Table */}
            <AdminProductsTable />
          </div>
        </section>
      </div>
    </main>
  );
}
