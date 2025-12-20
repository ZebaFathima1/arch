"use client";

import { fixBugBasedOnEnvironment } from "@/features/environmentAwareFixing";
import { useState } from "react";

export default function EnvironmentAwareFixingPage() {
  const [bugDetails, setBugDetails] = useState("");
  const [environment, setEnvironment] = useState({
    os: "Windows",
    nodeVersion: "16.0.0",
    framework: "React",
  });
  const [output, setOutput] = useState("");

  const handleFixBug = () => {
    const fix = fixBugBasedOnEnvironment(bugDetails, {
      os: environment.os as "Windows" | "Linux",
      nodeVersion: environment.nodeVersion,
      framework: environment.framework as "Django" | "React" | "Next.js",
    });
    setOutput(fix);
  };

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-4">Environment-Aware Bug Fixing</h1>
      <p>This feature provides bug fixes tailored to your development environment.</p>
      <div className="mt-4">
        <textarea
          value={bugDetails}
          onChange={(e) => setBugDetails(e.target.value)}
          placeholder="Describe the bug..."
          className="w-full p-2 rounded bg-gray-800 text-white"
        />
        <div className="mt-4 grid grid-cols-3 gap-4">
          <select
            value={environment.os}
            onChange={(e) => setEnvironment({ ...environment, os: e.target.value })}
            className="p-2 rounded bg-gray-800 text-white"
          >
            <option value="Windows">Windows</option>
            <option value="Linux">Linux</option>
          </select>
          <select
            value={environment.framework}
            onChange={(e) => setEnvironment({ ...environment, framework: e.target.value })}
            className="p-2 rounded bg-gray-800 text-white"
          >
            <option value="React">React</option>
            <option value="Next.js">Next.js</option>
            <option value="Django">Django</option>
          </select>
          <input
            type="text"
            value={environment.nodeVersion}
            onChange={(e) => setEnvironment({ ...environment, nodeVersion: e.target.value })}
            placeholder="Node Version"
            className="p-2 rounded bg-gray-800 text-white"
          />
        </div>
        <button
          onClick={handleFixBug}
          className="mt-2 px-4 py-2 bg-blue-500 rounded hover:bg-blue-600"
        >
          Fix Bug
        </button>
      </div>
      {output && (
        <div className="mt-4 p-4 bg-gray-900 rounded">
          <h2 className="text-xl font-semibold">Fix Suggestion:</h2>
          <pre className="whitespace-pre-wrap">{output}</pre>
        </div>
      )}
    </div>
  );
}