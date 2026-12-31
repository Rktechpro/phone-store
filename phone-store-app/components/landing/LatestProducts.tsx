"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ShoppingCart,
  Star,
  Clock,
  Loader2,
  Package,
} from "lucide-react";
import { message } from "antd";
import { httpRequest } from "@/lib/httpRequest";

interface Product {
  _id: string;
  productId: string;
  productName: string;
  productDescription: string;
  productBrand: string;
  productImage: string;
  productPrice: number;
  productStock: number;
  productRating: number;
  productReviews: number;
  createdAt: string;
}

export const LatestProducts = () => {
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [addingId, setAddingId] = useState<string | null>(null);

  const fetchLatestProducts = async () => {
    try {
      setLoading(true);

      const response = await httpRequest.get("/product");

      const latest: Product[] = (response.data.data || [])
        .sort(
          (a: Product, b: Product) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        )
        .slice(0, 4);

      setProducts(latest);
    } catch (error) {
      console.error("Latest products error:", error);
      message.error("Unable to load latest products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLatestProducts();
  }, []);

  const getImageUrl = (image: string) => {
    if (!image) return "/images/placeholder.png";

    if (image.startsWith("http")) return image;

    const serverUrl =
      process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8080";

    return `${serverUrl.replace(/\/$/, "")}/${image.replace(/^\//, "")}`;
  };

  const addToCart = async (productId: string) => {
    try {
      setAddingId(productId);

      await httpRequest.post("/cart/add", {
        productId,
        quantity: 1,
      });

      message.success("Added to cart successfully!");
    } catch (error) {
      console.error("Add to cart error:", error);
      message.error("Please login to add products to cart");
    } finally {
      setAddingId(null);
    }
  };

  return (
    <section className="bg-white px-5 py-16 md:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-10 flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2 font-semibold text-red-600">
              <Clock size={17} />
              JUST ARRIVED
            </div>

            <h2 className="mt-3 text-3xl font-extrabold text-black md:text-4xl">
              Latest Products
            </h2>

            <p className="mt-3 text-gray-500">
              Explore our newest smartphone arrivals.
            </p>
          </div>

          <button
            type="button"
            onClick={() => router.push("/products")}
            className="hidden items-center gap-2 font-semibold text-red-600 hover:text-red-700 sm:flex"
          >
            View All <ArrowRight size={17} />
          </button>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex min-h-60 flex-col items-center justify-center gap-3">
            <Loader2 size={38} className="animate-spin text-red-600" />
            <p className="text-sm text-gray-500">Loading latest products...</p>
          </div>
        ) : products.length === 0 ? (
          /* Empty State */
          <div className="flex min-h-60 flex-col items-center justify-center rounded-2xl bg-gray-50">
            <ShoppingCart size={45} className="text-gray-300" />

            <h3 className="mt-4 text-lg font-bold text-gray-800">
              No Latest Products
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              New smartphones will appear here.
            </p>
          </div>
        ) : (
          /* Products Grid */
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <div
                key={product._id || product.productId}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Image */}
                <div
                  onClick={() => router.push(`/products/${product.productId}`)}
                  className="relative flex h-60 cursor-pointer items-center justify-center bg-gray-50"
                >
                  <Image
                    src={getImageUrl(product.productImage)}
                    alt={product.productName}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain p-5 transition duration-300 group-hover:scale-105"
                    unoptimized
                  />

                  <span className="absolute left-3 top-3 rounded-lg bg-green-600 px-3 py-1 text-xs font-semibold text-white">
                    New Arrival
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-3 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-red-600">
                    {product.productBrand}
                  </p>

                  <h3
                    onClick={() =>
                      router.push(`/products/${product.productId}`)
                    }
                    className="cursor-pointer truncate text-lg font-bold text-gray-900 hover:text-red-600"
                  >
                    {product.productName}
                  </h3>

                  <p className="line-clamp-2 min-h-10 text-sm text-gray-500">
                    {product.productDescription}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-2">
                    <Star
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />

                    <span className="text-sm font-semibold text-gray-700">
                      {product.productRating || 0}
                    </span>

                    <span className="text-xs text-gray-400">
                      ({product.productReviews || 0} Reviews)
                    </span>
                  </div>

                  {/* Price and Stock */}
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-extrabold text-black">
                      ₹{product.productPrice?.toLocaleString("en-IN")}
                    </span>

                    <span
                      className={`flex items-center gap-1 text-xs ${
                        product.productStock > 0
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      <Package size={14} />

                      {product.productStock > 0 ? "In Stock" : "Out of Stock"}
                    </span>
                  </div>

                  {/* Add To Cart */}
                  <button
                    type="button"
                    disabled={
                      product.productStock <= 0 ||
                      addingId === product.productId
                    }
                    onClick={() => addToCart(product.productId)}
                    className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-red-600 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {addingId === product.productId ? (
                      <>
                        <Loader2 size={17} className="animate-spin" />
                        Adding...
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={17} />
                        {product.productStock <= 0
                          ? "Out of Stock"
                          : "Add To Cart"}
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Mobile View All */}
        <div className="mt-10 text-center sm:hidden">
          <button
            type="button"
            onClick={() => router.push("/products")}
            className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"
          >
            View All Products
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default LatestProducts;
