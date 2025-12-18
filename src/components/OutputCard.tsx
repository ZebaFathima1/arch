"use client"

import React from "react";
import { motion } from "framer-motion";
import Editor from "@monaco-editor/react";
import { Copy } from "lucide-react";

export default function OutputCard({ fixedCode, visibleLines, showSuccess, copyToClipboard, copied }: any) {
  const allLines = fixedCode ? fixedCode.split("\n") : [];
  return (
    <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65 }} className="glass-xl rounded-2xl p-6 relative z-10 card-lift">
      <div className="flex items-start justify-between mb-4">
        <div className="card-title">Fixed Code (Python)</div>
        {showSuccess && (
          <button onClick={copyToClipboard} className="btn-cta px-3 py-1 rounded-full flex items-center gap-2">
            <Copy size={14} /> {copied ? "Copied" : "Copy"}
          </button>
        )}
      </div>

      {!showSuccess ? (
        <div className="min-h-[260px] flex items-center justify-center">
          <div className="waiting-pulse text-autofix-silver/60">Waiting for AutoFixX...</div>
        </div>
      ) : (
        <div className="mt-2 bg-[#071019] rounded-md p-3 font-code text-sm text-autofix-silver overflow-hidden">
          {/* If visibleLines are being revealed progressively, show them line-by-line with small animation */}
          {visibleLines && visibleLines.length > 0 && visibleLines.length < allLines.length ? (
            <div className="progressive-code">
              {visibleLines.map((ln: string, i: number) => (
                <div key={i} className="code-line" style={{ animationDelay: `${i * 45}ms` }}>
                  {ln === "" ? "\u00A0" : ln}
                </div>
              ))}
            </div>
          ) : (
            <Editor height="360px" language="python" theme="vs-dark" value={fixedCode} options={{ readOnly: true, minimap: { enabled: false }, fontSize: 13, lineNumbers: 'on' }} />
          )}
        </div>
      )}
    </motion.div>
  );
}
