import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Cursor from "@/components/Cursor";
import ConditionalBackground from "@/components/ConditionalBackground";
import RemoveDevOverlay from "@/components/RemoveDevOverlay";
import ConditionalPageTransition from "@/components/ConditionalPageTransition";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AutoFixX — AI That Fixes Your Code",
  description:
    "Paste your bug. Get the fix. Instantly. AI-powered code bug fixing assistant.",
  keywords: "AI, code fix, bug fixing, programming, developer tools",
  authors: [{ name: "AutoFixX Team" }],
  openGraph: {
    title: "AutoFixX — AI That Fixes Your Code",
    description: "Paste your bug. Get the fix. Instantly.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`}
      >
        <Cursor />
        <ConditionalBackground />
        <Header />
        <RemoveDevOverlay />
        <main className="pt-24 site-content">
          <ConditionalPageTransition>{children}</ConditionalPageTransition>
        </main>
      </body>
    </html>
  );
}
