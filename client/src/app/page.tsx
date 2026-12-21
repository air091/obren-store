"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import FeaturedProducts from "@/components/FeaturedProducts";

export default function Home() {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  function handleMouseMove(event: React.MouseEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();

    setCursor({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  }

  return (
    <main className="min-h-screen bg-[#f2eedf] text-[#29251f]">
      <Navbar />

      {/* Hero Section */}
      <section
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className="relative isolate overflow-hidden bg-[#102c20] text-[#f2eedf]"
      >
        {/* Cursor Following Light */}
        <div
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
          style={{
            opacity: isHovering ? 1 : 0,
            background: `radial-gradient(
              350px circle at ${cursor.x}px ${cursor.y}px,
              rgba(197, 172, 99, 0.18),
              rgba(119, 117, 47, 0.07) 35%,
              transparent 70%
            )`,
          }}
        />

        {/* Decorative Botanical Leaves */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          {/* Left Botanical Branch */}
          <svg
            viewBox="0 0 300 400"
            fill="none"
            className="absolute -left-16 top-0 h-[380px] w-[280px] -rotate-12 text-[#a5a06a] opacity-[0.10] md:left-0 md:top-10"
            aria-hidden="true"
          >
            <path
              d="M30 380 Q100 260 140 180 Q180 100 250 20"
              stroke="currentColor"
              strokeWidth="2"
            />

            <g fill="currentColor">
              <path d="M115 230 C55 225 45 175 50 145 C95 150 125 180 115 230Z" />
              <path d="M125 205 C130 150 175 125 205 125 C200 170 170 205 125 205Z" />
              <path d="M155 145 C100 125 100 80 110 55 C150 70 170 105 155 145Z" />
              <path d="M175 110 C180 65 220 40 245 45 C240 85 210 115 175 110Z" />
              <path d="M85 285 C35 270 20 235 25 205 C65 215 95 245 85 285Z" />
              <path d="M195 75 C165 40 180 10 200 0 C225 30 220 60 195 75Z" />
            </g>
          </svg>

          {/* Right Botanical Branch */}
          <svg
            viewBox="0 0 300 400"
            fill="none"
            className="absolute -bottom-20 -right-20 h-[420px] w-[300px] rotate-[25deg] text-[#a5a06a] opacity-[0.08] md:-right-10 md:bottom-0"
            aria-hidden="true"
          >
            <path
              d="M30 380 Q100 260 140 180 Q180 100 250 20"
              stroke="currentColor"
              strokeWidth="2"
            />

            <g fill="currentColor">
              <path d="M115 230 C55 225 45 175 50 145 C95 150 125 180 115 230Z" />
              <path d="M125 205 C130 150 175 125 205 125 C200 170 170 205 125 205Z" />
              <path d="M155 145 C100 125 100 80 110 55 C150 70 170 105 155 145Z" />
              <path d="M175 110 C180 65 220 40 245 45 C240 85 210 115 175 110Z" />
              <path d="M85 285 C35 270 20 235 25 205 C65 215 95 245 85 285Z" />
              <path d="M195 75 C165 40 180 10 200 0 C225 30 220 60 195 75Z" />
            </g>
          </svg>
        </div>

        <div className="relative z-10 mx-auto grid min-h-[600px] max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:gap-8 md:py-20">
          {/* Hero Content */}
          <div className="relative z-10 text-center md:text-left">
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#c5ac63]">
              The Art of Fragrance
            </p>

            <h1 className="mt-8 font-serif text-5xl font-normal leading-tight sm:text-6xl md:text-6xl lg:text-7xl">
              A Fragrance
              <br />
              Worth Remembering.
            </h1>

            <div className="mx-auto mt-8 h-px w-16 bg-[#c5ac63] md:mx-0" />

            <p className="mt-8 max-w-lg text-sm leading-8 text-[#d5d0bd] md:text-base">
              Discover fragrances that express your individuality and leave a
              lasting impression.
            </p>

            <Link
              href="/collections"
              className="mt-10 inline-flex border border-[#c5ac63] bg-[#c5ac63] px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#102c20] transition duration-300 hover:bg-transparent hover:text-[#c5ac63]"
            >
              Explore Collection
              <span className="ml-3">→</span>
            </Link>

            <p className="mt-12 text-[10px] uppercase tracking-[0.3em] text-[#c5ac63]">
              Exclusive · Mysterious · Unmissable
            </p>
          </div>

          {/* Product Showcase */}
          <div className="relative mx-auto flex w-full max-w-md items-center justify-center">
            {/* Soft Background Glow */}
            <div className="absolute h-[300px] w-[300px] rounded-full bg-[#77752f]/20 blur-3xl md:h-[380px] md:w-[380px]" />

            {/* Decorative Gold Ring */}
            <div className="absolute h-[300px] w-[300px] rounded-full border border-[#c5ac63]/30 md:h-[380px] md:w-[380px]" />

            {/* Product Image */}
            <div className="relative z-10 aspect-square w-full max-w-[560px]">
              <Image
                src="/products/oryn-nobg.png"
                alt="Oryn fragrance by Obren"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain drop-shadow-2xl"
              />
            </div>

            {/* Small Brand Accent */}
            <div className="absolute bottom-2 right-0 z-20 border-l border-[#c5ac63] pl-4">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#c5ac63]">
                Obren Collections
              </p>

              <p className="mt-1 font-serif text-lg text-[#f2eedf]">
                Discover Your Scent
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <FeaturedProducts />
    </main>
  );
}
