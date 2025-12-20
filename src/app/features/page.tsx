"use client";

import React, { useState } from "react";
import Link from "next/link";
import { explainBug } from "@/features/mentorMode";
import { fixBugBasedOnEnvironment } from "@/features/environmentAwareFixing";
import { respondBasedOnSeverity } from "@/features/emotionalDeveloperMode";
import { generateFixReplay, explainFixImpact } from "@/features/bugFixConfidenceReplay";
import { predictBugRisk } from "@/features/bugPrediction";
import { generateBugStory } from "@/features/bugToStoryGenerator";
import { enableHackathonMode, fastFix } from "@/features/hackathonMode";

export default function FeaturesPage() {
  const [output, setOutput] = useState<string>("");

  const handleFeature = (feature: string) => {
    switch (feature) {
      case "mentorMode":
        setOutput(explainBug("syntax error"));
        break;
      case "environmentAwareFixing":
        setOutput(
          fixBugBasedOnEnvironment("null pointer exception", {
            os: "Windows",
            nodeVersion: "16.0.0",
            framework: "React",
          })
        );
        break;
      case "emotionalDeveloperMode":
        setOutput(respondBasedOnSeverity("major"));
        break;
      case "bugFixConfidenceReplay":
        setOutput(
          generateFixReplay([
            {
              file: "src/app/page.tsx",
              line: 10,
              oldCode: "console.log('Hello')",
              newCode: "console.log('Hello, World!')",
            },
          ]) +
            "\n" +
            explainFixImpact("Improved user greeting message.")
        );
        break;
      case "bugPrediction":
        setOutput(predictBugRisk("eval('dangerous code')"));
        break;
      case "bugToStoryGenerator":
        setOutput(generateBugStory("syntax error"));
        break;
      case "hackathonMode":
        setOutput(
          enableHackathonMode() + "\n" + fastFix("Critical bug in production")
        );
        break;
      default:
        setOutput("Unknown feature");
    }
  };

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-4">AutoFixX Features</h1>
      <ul className="grid grid-cols-2 gap-4">
        <li>
          <Link
            href="/features/mentor-mode"
            className="bg-blue-500 p-2 rounded block text-center"
          >
            AutoFix Mentor Mode
          </Link>
        </li>
        <li>
          <Link
            href="/features/environment-aware-fixing"
            className="bg-blue-500 p-2 rounded block text-center"
          >
            Environment-Aware Bug Fixing
          </Link>
        </li>
        <li>
          <Link
            href="/features/emotional-developer-mode"
            className="bg-blue-500 p-2 rounded block text-center"
          >
            Emotional Developer Mode
          </Link>
        </li>
        <li>
          <Link
            href="/features/bug-fix-confidence-replay"
            className="bg-blue-500 p-2 rounded block text-center"
          >
            Bug Fix Confidence Replay
          </Link>
        </li>
        <li>
          <Link
            href="/features/bug-prediction"
            className="bg-blue-500 p-2 rounded block text-center"
          >
            Bug Prediction
          </Link>
        </li>
        <li>
          <Link
            href="/features/bug-to-story-generator"
            className="bg-blue-500 p-2 rounded block text-center"
          >
            Bug-to-Story Generator
          </Link>
        </li>
        <li>
          <Link
            href="/features/hackathon-mode"
            className="bg-blue-500 p-2 rounded block text-center"
          >
            Hackathon Mode
          </Link>
        </li>
      </ul>
    </div>
  );
}