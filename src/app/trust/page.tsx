"use client";

import { motion } from "framer-motion";

export default function TrustPage() {
  return (
    <div className="min-h-screen px-6 py-24">
      <div className="max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="text-4xl font-extrabold text-autofix-silver mb-6 large-heading"
        >
          Trust & Vision
        </motion.h1>
        <p className="text-autofix-silver/80 mb-8">
          AutoFixX is built for reliability, safety, and developer trust. We
          focus on reproducible repairs, explainability, and minimal surface
          area changes.
        </p>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="glass rounded-lg p-6"
          >
            <h3 className="font-semibold mb-2">Reliability</h3>
            <p className="text-sm text-autofix-silver/80">
              Deterministic fixes with regression checks and CI integration.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.08, ease: "easeOut" }}
            className="glass rounded-lg p-6"
          >
            <h3 className="font-semibold mb-2">Safety</h3>
            <p className="text-sm text-autofix-silver/80">
              Change provenance, human-in-loop review, and conservative patches
              by default.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.16, ease: "easeOut" }}
            className="glass rounded-lg p-6"
          >
            <h3 className="font-semibold mb-2">Explainability</h3>
            <p className="text-sm text-autofix-silver/80">
              Every suggested fix includes rationale and confidence scores to
              help reviewers.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
