"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const brokenCode = `function calculateSum(a, b) {
  return a + b; // Bug: should be a - b
}`;

const fixedCode = `function calculateSum(a, b) {
  return a - b; // Fixed: correct subtraction
}`;

export default function AnimatedCode() {
  const [code, setCode] = useState(brokenCode);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCode(fixedCode);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 large-heading accent-blue">
          See AutoFixX in Action
        </h2>
        <div className="glass rounded-lg p-6">
          <motion.pre
            key={code}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="text-green-400 font-mono text-sm md:text-base"
          >
            <code>{code}</code>
          </motion.pre>
        </div>
      </div>
    </section>
  );
}
