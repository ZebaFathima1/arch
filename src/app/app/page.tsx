"use client";

import React, { useState, Suspense } from "react";
import dynamic from "next/dynamic";

const MonacoEditor = dynamic(
  () => import("@monaco-editor/react").then((m) => m.default),
  { ssr: false },
);

export default function AppHome() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFix = async () => {
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/fix", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: input }),
      });
      const data = await res.json();
      setOutput(data.fixed_code || "");
    } catch (e) {
      setOutput("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="large-heading mb-4">Fix Code</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section>
          <label className="text-sm text-slate-300 mb-2 block">
            Bug description & code
          </label>
          <div className="h-40">
            <Suspense
              fallback={
                <textarea
                  className="auth-input h-40"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
              }
            >
              <MonacoEditor
                height="160px"
                defaultLanguage="javascript"
                value={input}
                onChange={(v) => setInput(v || "")}
              />
            </Suspense>
          </div>
          <div className="mt-3">
            <button
              onClick={handleFix}
              className="btn-primary"
              disabled={loading}
            >
              {loading ? "Fixing…" : "Fix Code"}
            </button>
          </div>
        </section>
        <section>
          <label className="text-sm text-slate-300 mb-2 block">
            Corrected code
          </label>
          <div className="output-panel p-4 h-40 overflow-auto bg-[#03040a] rounded-md border border-white/6">
            <pre className="whitespace-pre-wrap text-sm">{output}</pre>
          </div>
        </section>
      </div>
    </div>
  );
}
