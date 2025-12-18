"use client"

import React from "react";
import { motion } from "framer-motion";
import Editor from "@monaco-editor/react";

export default function InputCard({
  bugDescription,
  setBugDescription,
  brokenCode,
  setBrokenCode,
}: any) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.65 }}
      className="glass-xl rounded-2xl p-6 relative z-10"
    >
      <div className="mb-6">
        <div className="card-title">Bug Description</div>
        <textarea
          aria-label="Bug Description"
          value={bugDescription}
          onChange={(e) => setBugDescription(e.target.value)}
          placeholder="Explain what’s going wrong…"
          className="mt-3 w-full min-h-[120px] rounded-md bg-transparent border border-slate-700 p-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-shadow"
        />
      </div>

      <div>
        <div className="card-title">Broken Code</div>
        <div className="mt-3 rounded-lg overflow-hidden border editor-border">
          <Editor
            height="340px"
            language="python"
            theme="vs-dark"
            value={brokenCode}
            onChange={(v) => setBrokenCode(v || "")}
            options={{ minimap: { enabled: false }, fontSize: 13, lineNumbers: 'on' }}
          />
        </div>
      </div>
    </motion.div>
  );
}
