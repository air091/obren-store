import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-xl font-bold tracking-widest">
          OBREN
        </Link>

        <div className="flex items-center gap-8 text-sm">
          <Link href="/" className="hover:text-gray-500">
            Home
          </Link>

          <Link href="/collections" className="hover:text-gray-500">
            Collections
          </Link>

          <Link href="/about" className="hover:text-gray-500">
            About
          </Link>
        </div>
      </nav>
    </header>
  );
}
