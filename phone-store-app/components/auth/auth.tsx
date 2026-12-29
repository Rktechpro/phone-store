"use client";

import { catchError } from "@/lib/catch.error";
import { httpRequest } from "@/lib/httpRequest";
import { message } from "antd";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuthStore } from "../store/auth.store";
import { UserRole } from "../types/types.auth";

export const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    role: "Customer" as UserRole,
  });

  const setAuth = useAuthStore((state) => state.setUser);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const endpoint = isLogin ? "/auth/login" : "/auth/signup";

      const payload = isLogin
        ? {
            email: formData.email,
            password: formData.password,
            role: formData.role,
          }
        : {
            fullname: formData.fullname,
            email: formData.email,
            password: formData.password,
            role: formData.role,
          };
      const response = await httpRequest.post(endpoint, payload);

      const user = response.data.data?.user;

      if (!user) {
        throw new Error("User data not received from server");
      }

      setAuth(user);

      message.success(response.data.message);

      if (user.role === "Admin") {
        router.replace("/admin/dashboard");
      } else if (user.role === "Vandor") {
        router.replace("/vandor/dashboard");
      } else if (user.role === "Customer") {
        router.replace("/");
      }
    } catch (error) {
      catchError(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-6xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-gray-100 grid lg:grid-cols-2">
        <section className="p-6 sm:p-10 lg:p-12">
          <div className="mb-10">
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-black">
              Phone<span className="text-red-600">Store.</span>
            </h1>
            <p className="text-sm text-gray-500 mt-2">
              Your trusted smartphone destination
            </p>
          </div>

          <div className="flex bg-gray-100 rounded-full p-1 mb-9">
            <button
              type="button"
              onClick={() => setIsLogin(true)}
              className={`flex-1 rounded-full py-3 font-semibold transition-all ${
                isLogin
                  ? "bg-red-600 text-white shadow-lg shadow-red-200"
                  : "text-gray-600 hover:text-black"
              }`}
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => setIsLogin(false)}
              className={`flex-1 rounded-full py-3 font-semibold transition-all ${
                !isLogin
                  ? "bg-red-600 text-white shadow-lg shadow-red-200"
                  : "text-gray-600 hover:text-black"
              }`}
            >
              Sign Up
            </button>
          </div>

          <div className="mb-7">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-950">
              {isLogin ? "Welcome Back!" : "Create Account"}
            </h2>
            <p className="text-gray-500 mt-3">
              {isLogin
                ? "Login to access your account."
                : "Join us and discover amazing smartphones."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullname"
                  value={formData.fullname}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-black outline-none focus:border-red-500 focus:bg-white transition"
                />
              </div>
            )}

            {!isLogin && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Select Role
                </label>

                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-black outline-none focus:border-red-500 focus:bg-white transition cursor-pointer"
                >
                  <option value="Customer">Customer</option>
                  <option value="Vandor">Vendor</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-black outline-none focus:border-red-500 focus:bg-white transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  minLength={6}
                  autoComplete="new password"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 pr-20 text-black outline-none focus:border-red-500 focus:bg-white transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-red-600"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {isLogin && (
              <div className="text-right">
                <a
                  href="/forgot-password"
                  className="text-sm font-semibold text-red-600 hover:text-red-700"
                >
                  Forgot Password?
                </a>
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-red-600 py-4 font-bold text-white text-lg shadow-lg shadow-red-200 hover:bg-red-700 hover:shadow-red-300 transition-all active:scale-[0.98]"
            >
              {isLogin ? "Login →" : "Create Account →"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-500">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 font-bold text-red-600 hover:text-red-700"
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>

          <p className="mt-10 text-center text-xs text-gray-400">
            © 2026 PhoneStore. All rights reserved.
          </p>
        </section>
        <section className="hidden lg:flex flex-col justify-between relative overflow-hidden bg-red-50 p-10">
          <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-red-100" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-red-200/60" />

          <div className="relative z-10 text-center mt-8">
            <p className="text-gray-900 text-3xl font-bold">Get the Latest</p>
            <h2 className="text-5xl font-black text-red-600 mt-2">
              Smartphones
            </h2>
            <p className="text-3xl font-bold text-gray-900 mt-2">
              at Best Prices
            </p>
            <p className="mt-4 text-gray-500 text-lg">
              Stay Connected. Stay Ahead.
            </p>
          </div>

          <div className="relative z-10 flex justify-center items-center py-8">
            <div className="w-full max-w-md">
              <div className="rounded-3xl bg-linear-to-br from-gray-900 via-gray-700 to-black p-5 shadow-2xl rotate-[-5deg]">
                <div className="rounded-2xl bg-black p-3">
                  <div className="h-64 rounded-xl bg-linear-to-br from-purple-500 via-pink-500 to-black flex flex-col items-center justify-center">
                    <span className="text-white text-5xl font-black">P</span>
                    <span className="text-white text-sm mt-2">PRO SERIES</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-3 text-center border-t border-red-200 pt-7">
            <div>
              <p className="text-2xl">🚚</p>
              <p className="text-sm font-semibold text-gray-800 mt-2">
                Free Shipping
              </p>
            </div>
            <div>
              <p className="text-2xl">🔒</p>
              <p className="text-sm font-semibold text-gray-800 mt-2">
                Secure Payment
              </p>
            </div>
            <div>
              <p className="text-2xl">🎧</p>
              <p className="text-sm font-semibold text-gray-800 mt-2">
                24/7 Support
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
