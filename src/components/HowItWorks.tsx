"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FileText, Cpu, CheckCircle } from "lucide-react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import axios from "axios";

const SectionBackground = dynamic(
  () => import("@/components/SectionBackground"),
  { ssr: false },
);

const steps = [
  {
    icon: FileText,
    title: "Detect broken code",
    description:
      "We identify failing or risky code paths before they impact production.",
  },
  {
    icon: Cpu,
    title: "Understand intent",
    description:
      "Contextual analysis evaluates expected behavior and developer intent.",
  },
  {
    icon: CheckCircle,
    title: "Generate correct fix",
    description:
      "Conservative, test-checked patches are proposed for easy review and merge.",
  },
];

export default function HowItWorks() {
  const pathRefs = useRef<SVGPathElement[]>([]);
  const nodeRefs = useRef<HTMLDivElement[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [buggyCode, setBuggyCode] = useState("");
  const [fixedCode, setFixedCode] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) gsap.registerPlugin?.(ScrollTrigger);
    // prepare strokes
    pathRefs.current.forEach((p, i) => {
      if (!p) return;
      const len = p.getTotalLength();
      p.style.strokeDasharray = String(len);
      p.style.strokeDashoffset = String(len);
      gsap.to(p, {
        strokeDashoffset: 0,
        duration: 1.0,
        delay: 0.2 + i * 0.25,
        ease: "power2.out",
      });
    });

    // pulse nodes
    nodeRefs.current.forEach((n, i) => {
      if (!n) return;
      gsap.fromTo(
        n,
        { scale: 0.9, opacity: 0.9 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          delay: 0.4 + i * 0.15,
          ease: "power2.out",
        },
      );
    });

    // Scroll-triggered reveal for steps (slow, deliberate)
    let ctx: any = null;
    if (!prefersReduced) {
      ctx = gsap.context(() => {
        const steps = gsap.utils.toArray(".how-step");
        gsap.fromTo(
          steps,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.18,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 80%",
              end: "bottom 40%",
              toggleActions: "play none none reverse",
            },
          },
        );
      }, containerRef);
    }

    return () => {
      ctx && ctx.revert && ctx.revert();
    };
  }, []);

  const handleFixCode = async () => {
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:8000/fix-code", {
        code: buggyCode,
      });
      setFixedCode(response.data.fixedCode);
    } catch (error) {
      console.error("Error fixing code:", error);
      setFixedCode("An error occurred while fixing the code.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto relative z-10">
        {/* background canvas */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {/* client-only animated background */}
        <div className="absolute inset-0 -z-10">
          <SectionBackground />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 neon-cyan">
          How It Works
        </h2>

        <div className="relative">
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 800 300"
            preserveAspectRatio="none"
          >
            {/* simple connecting paths between three nodes */}
            <path
              ref={(el) => {
                pathRefs.current[0] = el!;
              }}
              d="M120 150 C260 60 380 60 520 150"
              stroke="#00eaff"
              strokeWidth={2.5}
              fill="none"
              strokeLinecap="round"
            />
            <path
              ref={(el) => {
                pathRefs.current[1] = el!;
              }}
              d="M120 150 C260 240 380 240 520 150"
              stroke="#3be7ff"
              strokeWidth={1.8}
              fill="none"
              strokeLinecap="round"
              opacity={0.8}
            />
          </svg>

          <div
            className="flex justify-between items-center gap-6 relative z-10"
            ref={containerRef}
          >
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="how-step flex-1 flex flex-col items-center text-center glass rounded-lg p-6 mx-3"
              >
                <div
                  ref={(el) => {
                    nodeRefs.current[index] = el!;
                  }}
                  className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-autofix-cyan/10 to-autofix-blue/6 border border-autofix-cyan/10"
                >
                  <step.icon size={32} className="text-autofix-cyan/80" />
                </div>
                <h3 className="text-lg font-semibold mt-4 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-300 text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Code fixing section */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold mb-4">Fix Your Code</h3>
          <textarea
            placeholder="Enter buggy code here..."
            value={buggyCode}
            onChange={(e) => setBuggyCode(e.target.value)}
            className="w-full h-32 p-4 text-sm rounded-lg border border-gray-300 focus:ring-2 focus:ring-autofix-cyan/50 focus:outline-none resize-none"
          ></textarea>
          <button
            onClick={handleFixCode}
            disabled={loading}
            className="mt-4 px-6 py-3 text-sm font-semibold rounded-lg bg-autofix-cyan text-white hover:bg-autofix-cyan/90 transition-all disabled:opacity-50"
          >
            {loading ? "Fixing..." : "Fix Code"}
          </button>
          {fixedCode && (
            <div className="mt-6">
              <h4 className="text-lg font-semibold mb-2">Fixed Code:</h4>
              <pre className="p-4 text-sm rounded-lg bg-gray-800 overflow-x-auto">
                {fixedCode}
              </pre>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
