"use client";

import {
  ShieldCheck,
  Truck,
  Headset,
  CreditCard,
  BadgeCheck,
  RefreshCw,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "100% Genuine Products",
    description:
      "Shop confidently with authentic smartphones from trusted brands.",
  },
  {
    icon: Truck,
    title: "Fast & Secure Delivery",
    description:
      "Get your favourite smartphone delivered safely to your doorstep.",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description:
      "Enjoy safe and secure transactions with trusted payment options.",
  },
  {
    icon: Headset,
    title: "24/7 Customer Support",
    description: "Our support team is always ready to help with your queries.",
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    description:
      "Enjoy a convenient return process according to our return policy.",
  },
  {
    icon: BadgeCheck,
    title: "Trusted Shopping",
    description:
      "Experience a reliable and hassle-free smartphone shopping journey.",
  },
];

export const WhyChooseUs = () => {
  return (
    <section className="bg-gray-50 px-5 py-16 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="font-bold uppercase tracking-wider text-red-600">
            Why PhoneStore?
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-black md:text-4xl">
            Why Choose Us?
          </h2>

          <p className="mt-4 text-gray-500">
            We make smartphone shopping simple, secure and convenient with
            quality products and reliable service.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-gray-100 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-red-200 hover:shadow-xl"
              >
                <div className="mb-5 inline-flex rounded-2xl bg-red-50 p-4 text-red-600 transition group-hover:bg-red-600 group-hover:text-white">
                  <Icon size={30} strokeWidth={1.8} />
                </div>

                <h3 className="text-lg font-bold text-gray-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
