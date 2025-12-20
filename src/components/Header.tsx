"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/playground", label: "Playground" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About" },
  { href: "/docs", label: "Docs" },
  { href: "/features", label: "Features" }, // Added link to Features page
];

export default function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 w-full z-50 glass transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-lg shadow-xl/10 border-b border-white/5"
          : "backdrop-blur-md"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link
            href="/"
            className="flex items-center gap-4 text-3xl font-extrabold large-heading accent-cyan whitespace-nowrap"
          >
            <span className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/image.png"
                alt="AutoFixX Logo"
                className="h-14 w-auto object-contain align-middle drop-shadow-soft-blue animate-soft-glow"
                width={80}
                height={80}
                style={{ display: "inline-block", verticalAlign: "middle" }}
              />
              <span className="align-middle text-glow">AutoFixX</span>
            </span>
          </Link>
          <ul className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`hover:text-cyan-400 transition-colors ${
                    pathname === item.href ? "text-cyan-400" : "text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/login"
              className="px-3 py-2 rounded-full btn-cta font-semibold transition"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="px-4 py-2 rounded-full btn-cta font-semibold transition"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
