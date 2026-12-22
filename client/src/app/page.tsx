import Navbar from "@/components/Navbar";
import FeaturedProducts from "@/components/FeaturedProducts";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f2eedf] text-[#29251f]">
      <Navbar />

      <HeroSection />
      {/* Featured Products */}
      <FeaturedProducts />
    </main>
  );
}
