"use client";

import { respondBasedOnSeverity } from "@/features/emotionalDeveloperMode";
import { useState } from "react";

export default function EmotionalDeveloperModePage() {
  const [severity, setSeverity] = useState("minor");
  const [response, setResponse] = useState("");

  const handleResponse = () => {
    const message = respondBasedOnSeverity(severity as "minor" | "major");
    setResponse(message);
  };

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-4">Emotional Developer Mode</h1>
      <p>Responds to bugs based on their severity to help developers manage stress.</p>
      <div className="mt-4">
        <select
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
          className="p-2 rounded bg-gray-800 text-white"
        >
          <option value="minor">Minor Bug</option>
          <option value="major">Major Crash</option>
        </select>
        <button
          onClick={handleResponse}
          className="mt-2 px-4 py-2 bg-blue-500 rounded hover:bg-blue-600"
        >
          Get Response
        </button>
      </div>
      {response && (
        <div className="mt-4 p-4 bg-gray-900 rounded">
          <h2 className="text-xl font-semibold">Response:</h2>
          <p>{response}</p>
        </div>
      )}
    </div>
  );
}