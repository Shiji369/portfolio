"use client";

import React from "react";
import { ChevronUp, Shield, HelpCircle, Terminal } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="relative bg-[#070707] border-t border-white/5 py-12 z-20 overflow-hidden font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Slogan */}
        <div className="flex items-center space-x-3 text-left">
          <Terminal className="w-4 h-4 text-neon-green" />
          <p className="text-gray-400">
            &ldquo;<span className="text-white">Securing the Digital Future, One Vulnerability at a Time.</span>&rdquo;
            <span className="terminal-cursor text-neon-green"></span>
          </p>
        </div>

        {/* Right Side: Back to top & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
          
          {/* Diagnostic variables */}
          <div className="flex items-center space-x-3 text-gray-500 text-[10px]">
            <span>NODE_VERSION: v24.18.0</span>
            <span>•</span>
            <span>STAS: MG_UNIVERSITY</span>
          </div>

          <span className="text-gray-500">
            &copy; {new Date().getFullYear()} Shijimol S. All Rights Reserved.
          </span>

          <button
            onClick={scrollToTop}
            className="p-2 bg-[#0F0F0F] border border-white/5 hover:border-neon-green text-gray-400 hover:text-neon-green rounded transition-all duration-300 shadow-md hover:shadow-[0_0_10px_rgba(0,255,136,0.1)]"
            title="Scroll to Top"
          >
            <ChevronUp className="w-4 h-4" />
          </button>

        </div>

      </div>
    </footer>
  );
}
