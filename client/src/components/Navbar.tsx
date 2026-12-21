"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold tracking-widest"
          onClick={() => setIsMenuOpen(false)}
        >
          OBREN
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 text-sm md:flex">
          <Link href="/" className="transition hover:text-gray-500">
            Home
          </Link>

          <Link href="/collections" className="transition hover:text-gray-500">
            Collections
          </Link>

          <Link href="/about" className="transition hover:text-gray-500">
            About
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          className="flex flex-col gap-1.5 md:hidden cursor-pointer"
        >
          <span className="h-0.5 w-6 bg-black" />
          <span className="h-0.5 w-6 bg-black" />
          <span className="h-0.5 w-6 bg-black" />
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute left-0 top-full z-50 flex w-full flex-col gap-5 border-b border-gray-200 bg-white px-6 py-6 text-sm shadow-sm md:hidden">
            <Link href="/" onClick={() => setIsMenuOpen(false)}>
              Home
            </Link>

            <Link href="/collections" onClick={() => setIsMenuOpen(false)}>
              Collections
            </Link>

            <Link href="/about" onClick={() => setIsMenuOpen(false)}>
              About
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
