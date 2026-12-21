import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <section className="mx-auto max-w-7xl px-6 py-20">
        <h1 className="text-4xl font-bold tracking-tight">
          Discover Your Signature Scent.
        </h1>

        <p className="mt-4 max-w-xl text-gray-600">
          Explore our collection of carefully selected fragrances for every
          occasion.
        </p>

        <button className="mt-8 rounded-md bg-black px-6 py-3 text-white transition hover:bg-gray-800 cursor-pointer">
          Explore Collection
        </button>
      </section>
    </main>
  );
}
