"use client"

import React from "react";
import { usePathname } from "next/navigation";
import PageTransition from "./PageTransition";

export default function ConditionalPageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "";

  // Disable animated transitions on auth routes to avoid flicker
  if (pathname.startsWith("/login") || pathname.startsWith("/signup")) {
    return <>{children}</>;
  }

  return <PageTransition>{children}</PageTransition>;
}
