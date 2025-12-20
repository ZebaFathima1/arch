"use client";

import { explainBug } from "@/features/mentorMode";
import { useState } from "react";

export default function MentorModePage() {
  const [bugDetails, setBugDetails] = useState("");
  const [output, setOutput] = useState("");

  const handleExplainBug = () => {
    const explanation = explainBug(bugDetails);
    setOutput(explanation);
  };

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-4">AutoFix Mentor Mode</h1>
      <p>Mentor Mode helps developers by providing detailed explanations for common bugs.</p>
      <div className="mt-4">
        <textarea
          value={bugDetails}
          onChange={(e) => setBugDetails(e.target.value)}
          placeholder="Describe the bug..."
          className="w-full p-2 rounded bg-gray-800 text-white"
        />
        <button
          onClick={handleExplainBug}
          className="mt-2 px-4 py-2 bg-blue-500 rounded hover:bg-blue-600"
        >
          Explain Bug
        </button>
      </div>
      {output && (
        <div className="mt-4 p-4 bg-gray-900 rounded">
          <h2 className="text-xl font-semibold">Explanation:</h2>
          <pre className="whitespace-pre-wrap">{output}</pre>
        </div>
      )}
    </div>
  );
}