"use client";

import Hero from "@/components/Hero";
import AnimatedCode from "@/components/AnimatedCode";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";
import LandingBackground from "@/components/LandingBackground";

export default function Home() {
  return (
    <div className="min-h-screen relative">
      <LandingBackground />
      <main className="site-content">
        <Hero />
        <AnimatedCode />
        <Features />
        <HowItWorks />
        <Footer />
      </main>
    </div>
  );
}
