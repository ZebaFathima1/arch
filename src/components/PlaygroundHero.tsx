"use client";

import React from "react";
import { motion } from "framer-motion";

export default function PlaygroundHero() {
  return (
    <section className="playground-hero relative z-10 py-12">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-4 text-center"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold neon-title mb-2">
          AutoFixX Playground
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.18 }}
          className="text-lg md:text-xl text-autofix-silver/80 playground-subtitle"
        >
          Describe the bug. Paste the code. Let AutoFixX fix it.
        </motion.p>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.22, duration: 0.9 }}
          className="mx-auto mt-4 h-1 w-48 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full origin-left shadow-soft-blue"
        />
      </motion.div>
      <div className="hero-safe-space" />
    </section>
  );
}
