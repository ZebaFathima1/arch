"use client";

import { motion } from "framer-motion";

const cards = [
  {
    title: "CI / CD",
    desc: "Automatically repair pipeline-breaking changes before they reach builds.",
  },
  {
    title: "Pull Requests",
    desc: "Suggest fixes in PRs to reduce review time and human error.",
  },
  {
    title: "Bug Triage",
    desc: "Prioritize and auto-fix regressions detected in runtime.",
  },
  {
    title: "Legacy Code",
    desc: "Safely modernize and repair brittle legacy code at scale.",
  },
];

export default function UseCases() {
  return (
    <div className="min-h-screen px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-extrabold text-autofix-silver mb-6 large-heading"
        >
          Use Cases
        </motion.h1>
        <p className="text-autofix-silver/80 max-w-2xl mb-12">
          Enterprise problems we solve for engineering teams.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((c, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="glass p-6 rounded-lg"
            >
              <h3 className="font-semibold text-lg mb-2">{c.title}</h3>
              <p className="text-sm text-autofix-silver/75">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
