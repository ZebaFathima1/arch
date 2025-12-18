"use client";

import { motion } from "framer-motion";
import { Target, Lightbulb, Rocket } from "lucide-react";
import Footer from "@/components/Footer";

const sections = [
  {
    icon: Target,
    title: "The Problem We Solve",
    content:
      "Developers spend countless hours debugging code. AutoFixX automates the bug-fixing process, allowing developers to focus on building great software instead of fixing mundane bugs.",
  },
  {
    icon: Lightbulb,
    title: "Our Vision",
    content:
      "To create an AI assistant that understands code as well as humans do, making programming more efficient and accessible to everyone.",
  },
  {
    icon: Rocket,
    title: "Future Roadmap",
    content:
      "We're working on expanding language support, integrating with IDEs, and developing advanced features like automated testing and code review assistance.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen">
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-center mb-12 neon-purple"
          >
            About AutoFixX
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-lg p-8 mb-12"
          >
            <p className="text-gray-300 text-lg leading-relaxed">
              AutoFixX was born from a hackathon project aimed at
              revolutionizing the way developers approach bug fixing. By
              leveraging the power of AI and machine learning, we have created a
              tool that not only fixes bugs but also teaches developers about
              common pitfalls and best practices.
            </p>
          </motion.div>

          <div className="space-y-8">
            {sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="glass rounded-lg p-8"
              >
                <div className="flex items-center gap-4 mb-4">
                  <section.icon size={48} className="text-cyan-400" />
                  <h2 className="text-2xl font-bold">{section.title}</h2>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {section.content}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
