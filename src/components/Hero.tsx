"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";
import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const ThreeLogo = dynamic(() => import("@/components/ThreeLogo"), {
  ssr: false,
  loading: () => <div className="w-full h-64" />,
});

export default function Hero() {
  const logoRef = useRef<HTMLDivElement | null>(null);
  const [show3D, setShow3D] = React.useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    gsap.registerPlugin?.(ScrollTrigger);
    if (!logoRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(logoRef.current, {
        y: 20,
        ease: "none",
        scrollTrigger: {
          trigger: logoRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }, logoRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isDesktop = window.innerWidth >= 768;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isDesktop || prefersReduced) return; // keep SVG fallback for mobile or reduced motion

    // Try to load 3D during idle time or after a short delay
    const onIdle = () => setShow3D(true);
    if (typeof (window as any).requestIdleCallback === "function") {
      (window as any).requestIdleCallback(onIdle, { timeout: 1500 });
    } else {
      const t = setTimeout(onIdle, 1200);
      return () => clearTimeout(t);
    }
  }, []);
  return (
    <section className="min-h-screen flex items-center justify-center px-4 bg-autofix-black">
      <div className="max-w-6xl mx-auto text-center">
        <div className="mx-auto w-full md:w-3/4 lg:w-2/3">
          <div className="mb-8 -mt-12">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              ref={logoRef}
            >
              {show3D ? (
                <ThreeLogo />
              ) : (
                <div className="w-full h-40 md:h-64 flex items-center justify-center">
                  <svg
                    width="280"
                    height="96"
                    viewBox="0 0 560 192"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient id="lg" x1="0" x2="1">
                        <stop offset="0%" stopColor="#00eaff" stopOpacity="1" />
                        <stop offset="100%" stopColor="#7e6cff" stopOpacity="0.9" />
                      </linearGradient>
                    </defs>
                    <rect x="0" y="0" width="560" height="192" rx="12" fill="rgba(6,8,12,0.32)" />
                    <g transform="translate(32,24)">
                      <path d="M12 72c0-22 18-40 40-40s40 18 40 40-18 40-40 40S12 94 12 72z" fill="url(#lg)" opacity="0.18" />
                      <text x="120" y="72" fill="#dff8ff" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="28">AutoFixX</text>
                      <text x="120" y="104" fill="#9fbfca" fontFamily="Inter, sans-serif" fontSize="12">AI-assisted code fixes</text>
                    </g>
                  </svg>
                </div>
              )}
            </motion.div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="hero-title text-4xl md:text-6xl font-heading font-extrabold mb-4 text-autofix-silver"
          >
            AutoFixX fixes broken code before it reaches production.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12 }}
            className="text-lg md:text-xl text-autofix-silver/80 mb-8 max-w-2xl mx-auto"
          >
            AI-powered bug detection and repair that integrates into your CI/CD
            and pull-request workflows.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="flex justify-center gap-4"
          >
            <Link
              href="/signup"
              className="interactive inline-flex items-center gap-3 px-6 py-3 btn-cta font-semibold transition"
            >
              Get Started
            </Link>
            <Link
              href="/login"
              className="interactive inline-flex items-center gap-3 px-5 py-3 btn-cta font-semibold transition"
            >
              Login
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
