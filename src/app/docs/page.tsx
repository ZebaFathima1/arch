"use client";

import { motion } from "framer-motion";
import { Code, Key, Clock } from "lucide-react";
import Footer from "@/components/Footer";

export default function Docs() {
  return (
    <div className="min-h-screen">
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-center mb-12 neon-green"
          >
            AutoFixX API Documentation
          </motion.h1>

          <div className="space-y-12">
            {/* Getting Started */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="glass rounded-lg p-8"
            >
              <h2 className="text-2xl font-bold mb-4">Getting Started</h2>
              <p className="text-gray-300 mb-4">
                To use the AutoFixX API, send a POST request to the /fix
                endpoint with your bug description and broken code.
              </p>
              <div className="bg-gray-800 rounded-lg p-4 font-mono text-sm">
                <p className="text-cyan-400">POST /fix</p>
                <p className="text-gray-300 mt-2">
                  Content-Type: application/json
                </p>
              </div>
            </motion.div>

            {/* Request Example */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass rounded-lg p-8"
            >
              <div className="flex items-center gap-4 mb-4">
                <Code size={32} className="text-purple-400" />
                <h2 className="text-2xl font-bold">Request Example</h2>
              </div>
              <pre className="bg-gray-800 rounded-lg p-4 overflow-x-auto text-green-400 font-mono text-sm">
                {`{
  "bug_description": "Function returns wrong result for subtraction",
  "broken_code": "function subtract(a, b) { return a + b; }"
}`}
              </pre>
            </motion.div>

            {/* Response Example */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass rounded-lg p-8"
            >
              <h2 className="text-2xl font-bold mb-4">Response Example</h2>
              <pre className="bg-gray-800 rounded-lg p-4 overflow-x-auto text-green-400 font-mono text-sm">
                {`{
  "fixed_code": "function subtract(a, b) { return a - b; }",
  "confidence": 0.95
}`}
              </pre>
            </motion.div>

            {/* Rate Limits */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="glass rounded-lg p-8"
            >
              <div className="flex items-center gap-4 mb-4">
                <Clock size={32} className="text-cyan-400" />
                <h2 className="text-2xl font-bold">Rate Limits</h2>
              </div>
              <ul className="text-gray-300 space-y-2">
                <li>• 100 requests per hour for free tier</li>
                <li>• 1000 requests per hour for premium tier</li>
                <li>• Contact us for enterprise plans</li>
              </ul>
            </motion.div>

            {/* Authentication */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="glass rounded-lg p-8"
            >
              <div className="flex items-center gap-4 mb-4">
                <Key size={32} className="text-purple-400" />
                <h2 className="text-2xl font-bold">Authentication</h2>
              </div>
              <p className="text-gray-300 mb-4">
                Include your API key in the request headers:
              </p>
              <div className="bg-gray-800 rounded-lg p-4 font-mono text-sm">
                <p className="text-cyan-400">
                  Authorization: Bearer {process.env.NEXT_PUBLIC_API_KEY}
                </p>
              </div>
              <p className="text-gray-300 mt-4">
                Get your API key from the dashboard after signing up.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
