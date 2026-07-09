"use client";

import React, { useState } from "react";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import BackgroundEffects from "@/components/BackgroundEffects";
import CursorGlow from "@/components/CursorGlow";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading ? (
        <Loader onFinish={() => setLoading(false)} />
      ) : (
        <div className="relative min-h-screen w-full overflow-x-hidden flex flex-col justify-between selection:bg-neon-green/30 selection:text-white">
          {/* Cyberpunk background and mouse effects */}
          <BackgroundEffects />
          <CursorGlow />

          {/* Header Shell */}
          <Navbar />

          {/* Portfolio Sections */}
          <main className="flex-1 w-full flex flex-col z-20">
            <Hero />
            <About />
            <Experience />
            <Education />
            <Skills />
            <Projects />
            <Certifications />
            <Contact />
          </main>

          {/* Footer */}
          <Footer />
        </div>
      )}
    </>
  );
}
