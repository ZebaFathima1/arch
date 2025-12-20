"use client";

import { useState } from "react";

interface ReplayItem {
  id: number;
  change: string;
  impact: string;
}

export default function BugFixConfidenceReplayPage() {
  const [replayData, setReplayData] = useState<ReplayItem[] | null>(null);

  const fetchReplayData = () => {
    // Simulated data fetching logic
    const data: ReplayItem[] = [
      {
        id: 1,
        change: "Updated function X to handle edge cases.",
        impact: "Improved reliability by 20%.",
      },
      {
        id: 2,
        change: "Refactored component Y for better readability.",
        impact: "Reduced code complexity by 15%.",
      },
    ];
    setReplayData(data);
  };

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-4">Bug Fix Confidence Replay</h1>
      <p>Review and understand the impact of your bug fixes with confidence.</p>
      <button
        onClick={fetchReplayData}
        className="mt-4 px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded"
      >
        Fetch Replay Data
      </button>
      {replayData && (
        <ul className="mt-4">
          {replayData.map((item) => (
            <li key={item.id} className="mb-2">
              <strong>Change:</strong> {item.change} <br />
              <strong>Impact:</strong> {item.impact}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}