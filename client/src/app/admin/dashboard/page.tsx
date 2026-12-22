import Link from "next/link";

const stats = [
  {
    label: "Total Products",
    value: "0",
    description: "All products in your store",
  },
  {
    label: "Published",
    value: "0",
    description: "Currently visible products",
  },
  {
    label: "Drafts",
    value: "0",
    description: "Unpublished products",
  },
];

export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen bg-[#f2eedf] text-[#29251f]">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-[#ded7c5] bg-[#faf8f1] md:flex md:flex-col">
          <div className="border-b border-[#ded7c5] px-8 py-8">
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
            <p className="mt-1 font-serif text-sm text-[#102c20]">
              Admin Panel
            </p>
          </div>
        </aside>

        {/* Main Content */}
        <section className="min-w-0 flex-1">
          {/* Header */}
          <header className="flex items-center justify-between border-b border-[#ded7c5] bg-[#faf8f1]/70 px-6 py-6 sm:px-10">
            <div>
              <p className="text-[9px] uppercase tracking-[0.3em] text-[#77752f]">
                Overview
              </p>
              <h2 className="mt-2 font-serif text-2xl text-[#102c20] sm:text-3xl">
                Dashboard
              </h2>
            </div>

            <p className="hidden text-xs text-[#71695e] sm:block">
              Welcome to your store administration.
            </p>
          </header>

          {/* Dashboard Content */}
          <div className="px-6 py-10 sm:px-10">
            <div className="mb-10">
              <p className="text-sm text-[#71695e]">
                Here's an overview of your store.
              </p>
            </div>

            {/* Statistics */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[#ded7c5] bg-[#faf8f1] p-7 shadow-sm"
                >
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#77752f]">
                    {stat.label}
                  </p>

                  <p className="mt-5 font-serif text-4xl text-[#102c20]">
                    {stat.value}
                  </p>

                  <p className="mt-3 text-xs text-[#71695e]">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="mt-12 rounded-xl border border-[#ded7c5] bg-[#faf8f1] p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-[#77752f]">
                    Store Management
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-[#102c20]">
                    Quick Access
                  </h3>
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <Link
                  href="/admin/products"
                  className="rounded-lg border border-[#ded7c5] p-5 transition hover:border-[#c5ac63] hover:bg-[#f2eedf]"
                >
                  <h4 className="font-serif text-lg text-[#102c20]">
                    Manage Products
                  </h4>
                  <p className="mt-2 text-xs text-[#71695e]">
                    Add, edit, and manage your perfume products.
                  </p>
                </Link>

                <Link
                  href="/admin/categories"
                  className="rounded-lg border border-[#ded7c5] p-5 transition hover:border-[#c5ac63] hover:bg-[#f2eedf]"
                >
                  <h4 className="font-serif text-lg text-[#102c20]">
                    Manage Categories
                  </h4>
                  <p className="mt-2 text-xs text-[#71695e]">
                    Organize your products into collections.
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
