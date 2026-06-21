"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import HeroSection from "@/components/sections/HeroSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import GeneratorSection from "@/components/sections/GeneratorSection";
import SamplesSection from "@/components/sections/SamplesSection";

export default function HomePage() {
  const [activeSection, setActiveSection] = useState("hero");

  // Track active section for nav highlight
  useEffect(() => {
    const sections = ["hero", "features", "generator", "samples", "history"];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -40% 0px" },
      );
      observer.observe(el);
      return observer;
    });

    return () => {
      observers.forEach((obs) => obs?.disconnect());
    };
  }, []);

  return (
    <main className="min-h-screen">
      <Navbar activeSection={activeSection} />

      <HeroSection />

      {/* Divider */}
      <div className="section-divider" />

      <FeaturesSection />

      <div className="section-divider" />

      <GeneratorSection />

      <div className="section-divider" />

      <SamplesSection />

      <div className="section-divider" />

      <div className="section-divider" />

      <Footer />
    </main>
  );
}
