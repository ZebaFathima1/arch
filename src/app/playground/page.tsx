"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import axios from "axios";

import PlaygroundBackground from "@/components/PlaygroundBackground";
import PlaygroundHero from "@/components/PlaygroundHero";
import InputCard from "@/components/InputCard";
import OutputCard from "@/components/OutputCard";
import AutoFixVisualizer from "@/components/AutoFixVisualizer";

const BACKEND_URL = "http://127.0.0.1:8000"; // 🔥 HARD-CODED (SAFE FOR NOW)

export default function Playground() {
  const [bugDescription, setBugDescription] = useState("");
  const [brokenCode, setBrokenCode] = useState("");
  const [fixedCode, setFixedCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const [vizState, setVizState] = useState<"idle" | "processing" | "done">("idle");

  useEffect(() => {
    const onProc = () => setVizState("processing");
    const onDone = () => setVizState("done");
    window.addEventListener("afx-processing", onProc as EventListener);
    window.addEventListener("afx-done", onDone as EventListener);
    return () => {
      window.removeEventListener("afx-processing", onProc as EventListener);
      window.removeEventListener("afx-done", onDone as EventListener);
    };
  }, []);

  // --------------------------------------
  // FIX CODE HANDLER (CORRECT VERSION)
  // --------------------------------------
  const handleFixCode = async () => {
    if (!brokenCode.trim()) {
      setError("Please provide broken code.");
      return;
    }

    setLoading(true);
    setError("");
    setShowSuccess(false);
    setFixedCode("");
    setVisibleLines([]);
    window.dispatchEvent(new CustomEvent("afx-processing"));

    try {
      const response = await axios.post(
        `${BACKEND_URL}/fix-code`,
        {
          buggy_code: brokenCode, // 🔥 MATCHES FASTAPI
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("API RESPONSE:", response.data); // 🔍 DEBUG

      const fixed = response.data.fixed_code || "";
      setFixedCode(fixed);

      const lines = fixed.split("\n");
      let idx = 0;

      const timer = setInterval(() => {
        setVisibleLines((prev) => [...prev, lines[idx]]);
        idx++;

        if (idx >= lines.length) {
          clearInterval(timer);
          setLoading(false);
          setTimeout(() => setShowSuccess(true), 120);
          window.dispatchEvent(new CustomEvent("afx-done"));
        }
      }, 40);

    } catch (err: any) {
      console.error("API ERROR:", err?.response?.data || err.message);
      setError("Failed to fix the code. Backend request failed.");
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!fixedCode) return;
    navigator.clipboard.writeText(fixedCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <PlaygroundBackground />
      <div className="relative z-20">
        <PlaygroundHero />

        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <InputCard
              bugDescription={bugDescription}
              setBugDescription={setBugDescription}
              brokenCode={brokenCode}
              setBrokenCode={setBrokenCode}
            />

            <OutputCard
              fixedCode={fixedCode}
              visibleLines={visibleLines}
              showSuccess={showSuccess}
              copyToClipboard={copyToClipboard}
              copied={copied}
            />
          </div>

          <div className="mt-10 flex flex-col items-center">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleFixCode}
              disabled={loading}
              className="btn-neon px-12 py-4 rounded-3xl flex items-center gap-3 text-lg font-semibold"
            >
              <Zap />
              {loading ? "Fixing…" : "Fix Code"}
            </motion.button>

            {error && (
              <p className="text-red-400 text-center mt-4">
                {error}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
