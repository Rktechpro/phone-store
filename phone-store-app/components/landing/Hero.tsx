"use client";

import Image from "next/image";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";

export const Hero = () => {
  const router = useRouter();

  return (
    <section className="bg-white px-5 py-14 md:px-12 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <div>
          <span className="rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
            New Collection 2026
          </span>

          <h1 className="mt-7 text-4xl font-extrabold leading-tight text-black md:text-6xl">
            Find Your
            <span className="block text-red-600">Perfect Phone.</span>
            Upgrade Your Life.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-gray-500">
            Discover the latest smartphones from top brands. Premium quality,
            unbeatable prices and reliable delivery at your doorstep.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => router.push("/products")}
              className="flex items-center gap-2 rounded-xl bg-red-600 px-7 py-4 font-semibold text-white transition hover:bg-red-700"
            >
              Shop Now <ArrowRight size={19} />
            </button>

            <button
              onClick={() => router.push("/products")}
              className="flex items-center gap-2 rounded-xl border border-gray-300 px-7 py-4 font-semibold text-black transition hover:border-red-600 hover:text-red-600"
            >
              <ShoppingBag size={19} />
              Explore Phones
            </button>
          </div>

          <div className="mt-12 flex gap-10">
            <div>
              <h3 className="text-2xl font-bold text-black">100+</h3>
              <p className="text-sm text-gray-500">Smartphones</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-black">100%</h3>
              <p className="text-sm text-gray-500">Genuine Products</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-black">24/7</h3>
              <p className="text-sm text-gray-500">Support</p>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="absolute inset-10 rounded-full bg-red-100 blur-3xl" />

          <Image
            src="/img/phone-hero.webp"
            alt="Premium smartphone"
            width={550}
            height={550}
            priority
            className="relative z-10 h-auto w-full max-w-lg object-contain"
          />

          <div className="absolute bottom-8 left-2 z-20 rounded-2xl bg-white p-4 shadow-xl md:left-0">
            <p className="text-xs text-gray-500">Discover the latest</p>
            <p className="font-bold text-black">Smartphone Collection</p>
          </div>
        </div>
      </div>
    </section>
  );
};
