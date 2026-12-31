import FeaturedProducts from "@/components/landing/FeaturedProducts";
import { Hero } from "@/components/landing/Hero";
import { LatestProducts } from "@/components/landing/LatestProducts";
import { Offers } from "@/components/landing/Offers";
import { WhyChooseUs } from "@/components/landing/WhyChooseUs";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Banner */}
      <Hero />

      {/* Featured Smartphones */}
      <FeaturedProducts />

      {/* Special Offers */}
      <Offers />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Latest Smartphone Arrivals */}
      <LatestProducts />
    </main>
  );
}
