import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f2eedf] text-[#29251f]">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        {/* Introduction */}
        <div className="relative isolate mx-auto max-w-3xl overflow-hidden py-8 text-center">
          {/* Faint Botanical Decoration */}
          <svg
            viewBox="0 0 300 400"
            fill="none"
            className="pointer-events-none absolute right-[-4rem] top-[-3rem] z-0 h-64 w-48 rotate-[25deg] text-[#77752f] opacity-[0.10] md:right-0 md:top-[-2rem] md:h-80 md:w-60"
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
            </g>
          </svg>

          <div className="relative z-10">
            <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-[#77752f]">
              The Story Behind Obren
            </p>

            <h1 className="mt-6 font-serif text-4xl font-normal leading-tight tracking-wide text-[#29251f] md:text-6xl">
              More Than Just
              <br />a Fragrance.
            </h1>

            <div className="mx-auto mt-8 h-px w-12 bg-[#c5ac63]" />

            <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-[#71695e] md:text-base">
              Welcome to Obren, a destination for discovering fragrances that
              complement your personality, express your individuality, and leave
              a lasting impression.
            </p>
          </div>
        </div>

        {/* Brand Philosophy */}
        <div className="mx-auto mt-24 grid max-w-5xl gap-12 border-t border-[#ded7c5] pt-16 md:grid-cols-2 md:gap-20">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-[#77752f]">
              Our Philosophy
            </p>

            <h2 className="mt-6 font-serif text-3xl font-normal leading-snug tracking-wide text-[#29251f] md:text-4xl">
              A scent tells a story without saying a word.
            </h2>

            <div className="mt-8 h-px w-12 bg-[#c5ac63]" />
          </div>

          <div className="space-y-6 text-sm leading-8 text-[#71695e]">
            <p>
              We believe that a fragrance is more than just a scent. It is part
              of how you express yourself, create memories, and leave a lasting
              impression.
            </p>

            <p>
              Our goal is to provide a carefully selected collection of
              fragrances that make discovering your next favorite scent a simple
              and enjoyable experience.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="relative mt-24 overflow-hidden bg-[#102c20] px-6 py-20 text-center text-[#f2eedf] md:px-12 md:py-24">
          {/* Subtle Botanical Accent */}
          <svg
            viewBox="0 0 300 400"
            fill="none"
            className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-56 -rotate-[20deg] text-[#c5ac63] opacity-[0.08] md:-left-4 md:h-80 md:w-60"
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
            </g>
          </svg>

          <div className="relative z-10">
            <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-[#c5ac63]">
              Discover Your Signature
            </p>

            <h2 className="mx-auto mt-6 max-w-2xl font-serif text-3xl font-normal leading-snug tracking-wide md:text-4xl">
              Find the Fragrance That Defines You.
            </h2>

            <div className="mx-auto mt-7 h-px w-12 bg-[#c5ac63]" />

            <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-[#d4cdb9]">
              Explore our collection and discover a fragrance that reflects your
              personality and style.
            </p>

            <Link
              href="/collections"
              className="mt-10 inline-flex border border-[#c5ac63] bg-[#c5ac63] px-8 py-4 text-[10px] font-medium uppercase tracking-[0.25em] text-[#102c20] transition duration-300 hover:border-[#f2eedf] hover:bg-[#f2eedf]"
            >
              Explore the Collection
              <span className="ml-4">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
