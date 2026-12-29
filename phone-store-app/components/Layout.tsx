"use client";

import type { FC } from "react";
import type ChildrenInterface from "@/interface/children.interface";
import { Avatar, Dropdown, message } from "antd";
import {
  ShoppingBag,
  ShoppingCart,
  Heart,
  User2,
  Menu,
  X,
  LogIn,
  LogOut,
  Smartphone,
  ChevronDown,
  Package,
  Headphones,
  User2Icon,
} from "lucide-react";

import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { httpRequest } from "@/lib/httpRequest";
import useSWR from "swr";
import { Fetcher } from "@/lib/fetch.url";
import { catchError } from "@/lib/catch.error";
const Layout: FC<ChildrenInterface> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const { data } = useSWR("/auth/profile", Fetcher);

  const isLoggedIn = data;

  const menu = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/products" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const categories = [
    { label: "Apple iPhone", href: "/products?brand=apple" },
    { label: "Samsung", href: "/products?brand=samsung" },
    { label: "OnePlus", href: "/products?brand=oneplus" },
    { label: "Vivo", href: "/products?brand=vivo" },
    { label: "Oppo", href: "/products?brand=oppo" },
    { label: "Realme", href: "/products?brand=realme" },
    { label: "Xiaomi", href: "/products?brand=xiaomi" },
  ];

  const handleLogout = async () => {
    try {
      const { data } = await httpRequest.post("/auth/logout");
      message.success(data.message);
      router.push("/auth");
      router.refresh();
    } catch (err) {
      catchError(err);
    }
  };

  const blacklists = ["/app", "/admin", "/vandor"];

  const isBlacklist = blacklists.some((path) => pathname.startsWith(path));

  if (isBlacklist) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between gap-5">
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <div className="bg-red-600 text-white p-2 rounded-lg">
                <ShoppingBag size={23} />
              </div>

              <span className="text-xl sm:text-2xl font-black tracking-tight">
                Phone<span className="text-red-600">Store</span>
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-7">
              {menu.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-semibold transition-colors ${
                    pathname === item.href
                      ? "text-red-600"
                      : "text-gray-700 hover:text-red-600"
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              <div className="relative">
                <button
                  onClick={() => setShopOpen(!shopOpen)}
                  className="flex items-center gap-1 text-sm font-semibold text-gray-700 hover:text-red-600"
                >
                  Categories
                  <ChevronDown size={16} />
                </button>

                {shopOpen && (
                  <div className="absolute top-9 left-0 w-52 bg-white border border-gray-200 shadow-xl rounded-xl p-3">
                    {categories.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setShopOpen(false)}
                        className="block px-3 py-2 text-sm rounded-lg text-gray-700 hover:bg-red-50 hover:text-red-600"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="hidden md:flex items-center gap-5">
              <Link
                href="/wishlist"
                className="relative text-gray-700 hover:text-red-600"
                aria-label="Wishlist"
              >
                <Heart size={22} />
              </Link>
              <Link
                href="/cart"
                className="relative text-gray-700 hover:text-red-600"
                aria-label="Shopping cart"
              >
                <ShoppingCart size={23} />
              </Link>

              {/* Authentication */}
              {isLoggedIn ? (
                <Dropdown
                  trigger={["click"]}
                  placement="bottomRight"
                  popupRender={() => (
                    <div className="w-48 rounded-xl bg-white shadow-xl border p-3">
                      <div className="px-2 py-2 border-b">
                        <p className="font-semibold">My Account</p>
                        <p className="text-xs text-gray-500">
                          Manage your account
                        </p>
                      </div>

                      <Link
                        href="/profile"
                        className="block px-2 py-2 text-sm hover:text-red-600"
                      >
                        My Profile
                      </Link>

                      <Link
                        href="/orders"
                        className="block px-2 py-2 text-sm hover:text-red-600"
                      >
                        My Orders
                      </Link>

                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-2 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <LogOut size={17} />
                        Logout
                      </button>
                    </div>
                  )}
                >
                  <Avatar icon={<User2 />} className="cursor-pointer" />
                </Dropdown>
              ) : (
                <Link
                  href="/auth"
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors"
                >
                  <LogIn size={18} />
                  Login
                </Link>
              )}
            </div>

            <button
              className="md:hidden text-gray-800"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={27} />
            </button>
          </div>
        </div>
      </nav>

      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-60 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-70 h-screen w-80 max-w-[85vw] bg-white shadow-2xl transition-transform duration-300 md:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="text-xl font-black"
          >
            Phone<span className="text-red-600">Store</span>
          </Link>

          <button onClick={() => setOpen(false)} aria-label="Close menu">
            <X size={25} />
          </button>
        </div>
        <div className="p-5 flex flex-col gap-5 overflow-y-auto h-[calc(100vh-80px)]">
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            <User2Icon size={22} className="text-gray-600" />
            <div>
              <p className="font-semibold">
                {isLoggedIn ? "Welcome Back!" : "Welcome!"}
              </p>
              <Link
                href={isLoggedIn ? "/profile" : "/login"}
                onClick={() => setOpen(false)}
                className="text-sm text-red-600 hover:text-red-700"
              >
                {isLoggedIn ? "My Account" : "Login / Register"}
              </Link>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            {menu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-3 py-3 rounded-lg font-medium text-gray-700 hover:bg-red-50 hover:text-red-600"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="border-t pt-4">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Smartphone size={19} />
              Shop By Brand
            </h3>

            {categories.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-2 text-sm text-gray-600 hover:text-red-600"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="border-t pt-4 flex flex-col gap-2">
            <Link
              href="/cart"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg"
            >
              <ShoppingCart size={19} />
              Shopping Cart
            </Link>

            <Link
              href="/wishlist"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg"
            >
              <Heart size={19} />
              Wishlist
            </Link>

            <Link
              href="/orders"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg"
            >
              <Package size={19} />
              My Orders
            </Link>
          </div>
        </div>
      </aside>

      <main className="flex-1 w-full">{children}</main>

      {/* Footer */}
      <footer className="bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <Link href="/" className="flex items-center gap-2">
                <ShoppingBag size={27} className="text-red-500" />

                <span className="text-2xl font-black">
                  Phone<span className="text-red-500">Store</span>
                </span>
              </Link>

              <p className="mt-5 text-sm leading-7 text-gray-400">
                Discover the latest smartphones from your favorite brands. Shop
                genuine smartphones at great prices with a convenient and secure
                shopping experience.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-5">Quick Links</h3>

              <ul className="space-y-3 text-sm text-gray-400">
                <li>
                  <Link href="/" className="hover:text-red-500">
                    Home
                  </Link>
                </li>

                <li>
                  <Link href="/products" className="hover:text-red-500">
                    All Products
                  </Link>
                </li>

                <li>
                  <Link href="/about" className="hover:text-red-500">
                    About Us
                  </Link>
                </li>

                <li>
                  <Link href="/contact" className="hover:text-red-500">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-5">Customer Service</h3>

              <ul className="space-y-3 text-sm text-gray-400">
                <li>
                  <Link href="/orders" className="hover:text-red-500">
                    Track Orders
                  </Link>
                </li>

                <li>
                  <Link href="/cart" className="hover:text-red-500">
                    Shopping Cart
                  </Link>
                </li>

                <li>
                  <Link href="/privacy" className="hover:text-red-500">
                    Privacy Policy
                  </Link>
                </li>

                <li>
                  <Link href="/terms" className="hover:text-red-500">
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-5">Need Help?</h3>

              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Headphones size={22} className="text-red-500" />
                Customer Support
              </div>

              <p className="mt-4 text-sm text-gray-400">
                We're here to help you find your perfect smartphone.
              </p>

              <Link
                href="/contact"
                className="inline-block mt-5 bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg text-sm font-semibold"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © 2026 PhoneStore. All rights reserved.
            </p>

            <div className="flex gap-5 text-sm text-gray-400">
              <Link href="/privacy" className="hover:text-white">
                Privacy
              </Link>

              <Link href="/terms" className="hover:text-white">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
