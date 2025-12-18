"use client";

import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <div className="min-h-screen px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="text-4xl font-extrabold text-autofix-silver mb-6 large-heading"
        >
          Contact
        </motion.h1>
        <p className="text-autofix-silver/80 mb-8">
          For partnerships, enterprise licensing, and integrations contact us.
        </p>

        <div className="glass rounded-lg p-6">
          <ul className="space-y-3 text-autofix-silver">
            <li>
              Email:{" "}
              <a
                className="text-autofix-cyan"
                href="mailto:contact@autofixx.ai"
              >
                contact@autofixx.ai
              </a>
            </li>
            <li>
              GitHub:{" "}
              <a
                className="text-autofix-cyan"
                href="https://github.com/autofixx"
              >
                github.com/autofixx
              </a>
            </li>
            <li>
              Docs:{" "}
              <a className="text-autofix-cyan" href="/docs">
                Docs
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
