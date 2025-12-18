"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Editor from "@monaco-editor/react";
import AutoFixVisualizer from "@/components/AutoFixVisualizer";

export default function DemoPage() {
  const [output, setOutput] = useState<string>(
    "// fixed code will appear here",
  );
  const [running, setRunning] = useState(false);

  useEffect(() => {
    // subtle initialization for demo page (placeholder for GSAP)
  }, []);

  const runDemo = () => {
    if (running) return;
    setRunning(true);
    window.dispatchEvent(new CustomEvent("afx-processing"));
    setTimeout(() => {
      setOutput(
        `function calculateSum(a, b) {\n  return a - b; // Fixed by AutoFixX\n}`,
      );
      window.dispatchEvent(new CustomEvent("afx-done"));
      setRunning(false);
    }, 2200);
  };

  return (
    <div className="min-h-screen px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-4xl md:text-5xl font-extrabold text-autofix-silver mb-6"
        >
          Live AutoFix Demo
        </motion.h1>

        <p className="text-autofix-silver/80 max-w-2xl mb-10">
          Try a quick demo: paste a snippet, watch the AI process, and get the
          corrected output. The visualizer in the center reflects processing
          state.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="glass rounded-lg p-4">
            <h4 className="font-semibold mb-3">Input (Code)</h4>
            <Editor
              height="340px"
              language="javascript"
              theme="vs-dark"
              value={"// paste broken code here"}
              options={{ minimap: { enabled: false }, fontSize: 13 }}
            />
          </div>

          <div className="flex flex-col items-center justify-center">
            <AutoFixVisualizer />
            <div className="mt-4 text-sm text-autofix-silver/70">
              AI Processing
            </div>
            <button
              onClick={runDemo}
              className={`mt-4 px-4 py-2 rounded-full ${running ? "bg-gray-600" : "bg-autofix-cyan text-autofix-black"}`}
            >
              {running ? "Running…" : "Run Demo"}
            </button>
          </div>

          <div className="glass rounded-lg p-4">
            <h4 className="font-semibold mb-3">Fixed Output</h4>
            <Editor
              height="340px"
              language="javascript"
              theme="vs-dark"
              value={output}
              options={{
                readOnly: true,
                minimap: { enabled: false },
                fontSize: 13,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
