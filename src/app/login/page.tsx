"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement)?.value;
    const password = (form.elements.namedItem("password") as HTMLInputElement)
      ?.value;

    // prefer Supabase if configured
    try {
      if (
        process.env.NEXT_PUBLIC_SUPABASE_URL &&
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      ) {
        const mod = await import("@/lib/supabaseClient");
        const getSupabaseClient = mod.getSupabaseClient || mod.default;
        const supabase = await getSupabaseClient();
        if (supabase) {
          const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
          });
          if (error) throw error;
          router.push("/app");
          return;
        }
      }
    } catch (err) {
      // fallback to mock
    }

    // mock auth: set a cookie to satisfy middleware and localStorage
    const session = { email };
    try {
      document.cookie = `afx_session=${encodeURIComponent(JSON.stringify(session))}; path=/; max-age=${60 * 60 * 24}`;
    } catch (e) {}
    localStorage.setItem("afx_user", JSON.stringify(session));
    router.push("/app");
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="auth-card"
        role="main"
      >
        <h1 className="large-heading mb-4">Log in to AutoFixX</h1>
        <form name="login" className="space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="sr-only">Email</span>
            <input
              name="email"
              aria-label="Email"
              type="email"
              required
              className="auth-input"
              placeholder="you@company.com"
            />
          </label>
          <label className="block">
            <span className="sr-only">Password</span>
            <input
              name="password"
              aria-label="Password"
              type="password"
              required
              className="auth-input"
              placeholder="••••••••"
            />
          </label>

          <div className="flex items-center justify-between text-sm">
            <a href="#" className="text-slate-300 hover:underline">
              Forgot password?
            </a>
            <button type="submit" className="btn-primary">
              Log In
            </button>
          </div>
        </form>

        <p className="mt-4 text-sm text-slate-300">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="text-cyan-300 hover:underline">
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
