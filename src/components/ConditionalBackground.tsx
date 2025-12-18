"use client";

import React from "react";
import { usePathname } from "next/navigation";
import GlobalBackground from "./GlobalBackground";

export default function ConditionalBackground() {
  const pathname = usePathname() || "";

  // Hide heavy 3D background on auth routes for clarity
  if (
    pathname.startsWith("/login") ||
    pathname.startsWith("/signup") ||
    pathname.startsWith("/app")
  ) {
    return null;
  }

  return <GlobalBackground />;
}
