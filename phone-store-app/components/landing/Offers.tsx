"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, Zap, Gift, Smartphone } from "lucide-react";

export const Offers = () => {
  const router = useRouter();

  return (
    <section className="bg-white px-5 py-16 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="font-semibold text-red-600">SPECIAL DEALS</p>
          <h2 className="mt-2 text-3xl font-extrabold text-black md:text-4xl">
            Exclusive Offers
          </h2>
          <p className="mt-3 text-gray-500">
            Upgrade your smartphone with our latest deals.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Main Offer */}
          <div className="relative flex min-h-87.5 overflow-hidden rounded-3xl bg-black p-8 text-white md:p-12">
            <div className="relative z-10 flex w-full flex-col items-start justify-center">
              <span className="flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-xs font-bold uppercase">
                <Zap size={15} />
                Limited Offer
              </span>

              <h3 className="mt-6 text-3xl font-extrabold md:text-5xl">
                Upgrade Your
                <span className="block text-red-500">Smartphone!</span>
              </h3>

              <p className="mt-4 max-w-xs text-sm leading-6 text-gray-300">
                Discover premium smartphones at exciting prices. Find your next
                favourite device today.
              </p>

              <button
                onClick={() => router.push("/products")}
                className="mt-7 flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
              >
                Shop Now <ArrowRight size={18} />
              </button>
            </div>

            <div className="absolute -right-12 -top-10 h-64 w-64 rounded-full bg-red-600/20 blur-3xl" />

            <div className="absolute bottom-5 right-3 hidden h-64 w-52 md:block">
              <Image
                src="/images/offer-phone.png"
                alt="Premium smartphone offer"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Secondary Offer */}
          <div className="relative flex min-h-87.5 flex-col justify-between overflow-hidden rounded-3xl bg-red-50 p-8 md:p-12">
            <div className="relative z-10">
              <div className="inline-flex rounded-xl bg-white p-3 text-red-600 shadow-sm">
                <Gift size={27} />
              </div>

              <h3 className="mt-6 text-3xl font-extrabold text-black md:text-4xl">
                Find Your
                <span className="block text-red-600">Dream Phone.</span>
              </h3>

              <p className="mt-4 max-w-xs text-sm leading-6 text-gray-600">
                Explore smartphones from your favourite brands and discover the
                latest technology.
              </p>

              <button
                onClick={() => router.push("/products")}
                className="mt-7 flex items-center gap-2 rounded-xl bg-black px-6 py-3 font-semibold text-white transition hover:bg-red-600"
              >
                Explore Collection <ArrowRight size={18} />
              </button>
            </div>

            <div className="absolute -bottom-12 -right-10 rounded-full bg-red-200/60 p-20">
              <Smartphone size={130} className="text-red-600" strokeWidth={1} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
