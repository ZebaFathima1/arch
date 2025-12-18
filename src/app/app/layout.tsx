"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    const u = localStorage.getItem("afx_user");
    if (!u) {
      router.replace("/login");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("afx_user");
    router.push("/");
  };

  return (
    <div className="app-root min-h-screen flex">
      <aside className="app-sidebar">
        <div className="p-4 border-b border-white/6">
          <Link href="/app" className="font-bold text-lg">
            AutoFixX
          </Link>
        </div>
        <nav className="p-4 space-y-2">
          <Link href="/app" className="block">
            Fix Code
          </Link>
          <Link href="/app/history" className="block">
            History
          </Link>
          <Link href="/app/projects" className="block">
            Projects
          </Link>
          <Link href="/app/settings" className="block">
            Settings
          </Link>
          <button onClick={handleLogout} className="mt-4 btn-primary w-full">
            Logout
          </button>
        </nav>
      </aside>
      <main className="app-main flex-1 p-6">{children}</main>
    </div>
  );
}
