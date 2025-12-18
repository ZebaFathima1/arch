"use client";

import { motion } from "framer-motion";
import { Database, Brain, TrendingUp } from "lucide-react";
import Footer from "@/components/Footer";

const sections = [
  {
    icon: Database,
    title: "Dataset Sources",
    content:
      "AutoFixX is trained on millions of real bug-fix pairs extracted from GitHub repositories across various programming languages. This ensures our AI understands real-world coding patterns and common mistakes.",
  },
  {
    icon: Brain,
    title: "Model Training Concept",
    content:
      "We use advanced transformer-based models fine-tuned specifically for code understanding and generation. The training process involves supervised learning on bug-fix pairs, followed by reinforcement learning for improved accuracy.",
  },
  {
    icon: TrendingUp,
    title: "Why AutoFixX Works Better",
    content:
      "Unlike general-purpose LLMs, AutoFixX is specialized for code fixing. It understands syntax, semantics, and common programming paradigms, resulting in more accurate and contextually appropriate fixes.",
  },
];

export default function HowItWorks() {
  return (
    <div className="min-h-screen">
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="text-4xl md:text-5xl font-bold text-center mb-12 large-heading accent-cyan"
          >
            How AutoFixX Works
          </motion.h1>

          <div className="space-y-12">
            {sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.18,
                  ease: "easeOut",
                }}
                className="glass rounded-lg p-8"
              >
                <div className="flex items-center gap-4 mb-4">
                  <section.icon size={48} className="text-purple-400" />
                  <h2 className="text-2xl font-bold">{section.title}</h2>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {section.content}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Animated Diagram Placeholder */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-16 glass rounded-lg p-8 text-center"
          >
            <h3 className="text-2xl font-bold mb-4 large-heading accent-blue">
              Training Pipeline
            </h3>
            <div className="flex justify-center items-center h-64 bg-gray-800 rounded-lg">
              <p className="text-gray-400">Interactive diagram would go here</p>
            </div>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
