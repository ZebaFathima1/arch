"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name =
      (e.currentTarget.elements.namedItem("name") as HTMLInputElement)?.value ||
      "User";
    const email =
      (e.currentTarget.elements.namedItem("email") as HTMLInputElement)
        ?.value || "user@company.com";
    const password = (
      e.currentTarget.elements.namedItem("password") as HTMLInputElement
    )?.value;

    try {
      if (
        process.env.NEXT_PUBLIC_SUPABASE_URL &&
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      ) {
        const mod = await import("@/lib/supabaseClient");
        const getSupabaseClient = mod.getSupabaseClient || mod.default;
        const supabase = await getSupabaseClient();
        if (supabase) {
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { name } },
          });
          if (error) throw error;
          router.push("/app");
          return;
        }
      }
    } catch (err) {
      // fallback
    }

    // mock signup: set cookie + localStorage
    const session = { name, email };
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
        <h1 className="large-heading mb-4">Create your AutoFixX account</h1>
        <form name="signup" className="space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="sr-only">Name</span>
            <input
              name="name"
              aria-label="Name"
              type="text"
              required
              className="auth-input"
              placeholder="Full name"
            />
          </label>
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
              placeholder="Create a password"
            />
          </label>
          <label className="block">
            <span className="sr-only">Confirm Password</span>
            <input
              name="confirm"
              aria-label="Confirm Password"
              type="password"
              required
              className="auth-input"
              placeholder="Confirm password"
            />
          </label>

          <label className="flex items-center text-sm gap-2">
            <input
              name="agree"
              type="checkbox"
              className="h-4 w-4 accent-cyan-400"
            />
            <span className="text-slate-300">Agree to Terms</span>
          </label>

          <div className="flex items-center justify-between text-sm">
            <button type="submit" className="btn-primary">
              Create Account
            </button>
            <Link href="/login" className="text-slate-300 hover:underline">
              Already have an account? Log in
            </Link>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
