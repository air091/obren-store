import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="hidden w-56 shrink-0 border-r border-[#ded7c5] bg-[#faf8f1] md:flex md:flex-col">
      <div className="border-b border-[#ded7c5] px-6 py-6">
        <h1 className="font-serif text-3xl tracking-[0.2em] text-[#102c20]">
          OBREN
        </h1>
        <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-[#77752f]">
          Administration
        </p>
      </div>

      <nav className="flex-1 space-y-2 px-4 py-8">
        <Link
          href="/admin/dashboard"
          className="block rounded-lg bg-[#102c20] px-4 py-3 text-xs font-medium tracking-wide text-[#f2eedf]"
        >
          Dashboard
        </Link>

        <Link
          href="/admin/products"
          className="block rounded-lg px-4 py-3 text-xs text-[#71695e] transition hover:bg-[#eeeade] hover:text-[#102c20]"
        >
          Products
        </Link>

        <Link
          href="/admin/categories"
          className="block rounded-lg px-4 py-3 text-xs text-[#71695e] transition hover:bg-[#eeeade] hover:text-[#102c20]"
        >
          Categories
        </Link>
      </nav>

      <div className="border-t border-[#ded7c5] px-6 py-6">
        <p className="text-[9px] uppercase tracking-[0.2em] text-[#71695e]">
          OBREN STORE
        </p>
        <p className="mt-1 font-serif text-sm text-[#102c20]">Admin Panel</p>
      </div>
    </aside>
  );
}
