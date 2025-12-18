"use client";

import { motion } from "framer-motion";
import React from "react";

export default function LandingBackground() {
  return (
    <div className="background-canvas fixed inset-0 -z-10 pointer-events-none">
      <motion.div
        className="floating-blob hidden md:block"
        initial={{ opacity: 0.12, y: 0 }}
        animate={{ opacity: 0.22, y: -12 }}
        transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
      />

      <motion.div
        style={{ left: 48, bottom: 48 }}
        className="floating-blob md:hidden"
        initial={{ opacity: 0.08, scale: 0.9 }}
        animate={{ opacity: 0.18, scale: 1.02 }}
        transition={{ duration: 7, repeat: Infinity, repeatType: "reverse" }}
      />

      <svg
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="g1" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#002338" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#001826" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#g1)" />
      </svg>
    </div>
  );
}
