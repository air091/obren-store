import Navbar from "@/components/Navbar";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-wider text-gray-500">
            Get to Know Us
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            About Obren Store
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-gray-600">
            Welcome to Obren Store, your destination for discovering fragrances
            that complement your personality and style.
          </p>

          <p className="mt-4 leading-relaxed text-gray-600">
            We believe that a fragrance is more than just a scent. It is part of
            how you express yourself, create memories, and leave a lasting
            impression.
          </p>

          <p className="mt-4 leading-relaxed text-gray-600">
            Our goal is to provide a carefully selected collection of fragrances
            that make discovering your next favorite scent a simple and
            enjoyable experience.
          </p>
        </div>

        <div className="mt-16 rounded-xl bg-gray-100 px-8 py-12 text-center">
          <h2 className="text-2xl font-bold">Find Your Signature Scent</h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Explore our collection and discover a fragrance that represents you.
          </p>

          <a
            href="/collections"
            className="mt-6 inline-block rounded-md bg-black px-6 py-3 font-medium text-white transition hover:bg-gray-800"
          >
            Explore Collection
          </a>
        </div>
      </section>
    </main>
  );
}
