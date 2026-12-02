import Link from 'next/link';

export default function Header() {
  return (
    <header className="flex items-center justify-between p-6 w-full">
      <div>
        <Link href="/" className="font-medium text-xl">
          OBREN
        </Link>
      </div>
      <nav>
        <ul className="flex items-center gap-x-6">
          <li>
            <Link href="/" className="hover:text-green-600">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about-us" className="hover:text-green-600">
              Shop
            </Link>
          </li>
          <li>
            <Link href="/about-us" className="hover:text-green-600">
              About Us
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
