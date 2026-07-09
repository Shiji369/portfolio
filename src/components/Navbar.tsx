"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ShieldAlert, Terminal, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section highlighters
      const scrollPosition = window.scrollY + 120;
      for (const item of navItems) {
        const el = document.getElementById(item.href.replace("#", ""));
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.href);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.getElementById(href.replace("#", ""));
    if (target) {
      const topOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#070707]/80 backdrop-blur-md border-b border-neon-green/10 shadow-[0_4px_30px_rgba(0,0,0,0.8)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Terminal Prefix */}
          <div className="flex items-center space-x-2">
            <Terminal className="text-neon-green w-5 h-5 animate-pulse" />
            <a
              href="#"
              className="font-mono font-bold text-sm sm:text-base text-white tracking-wider flex items-center"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <span className="text-neon-green">SHIJIMOL_S</span>
              <span className="text-neon-blue font-bold">:~$</span>
              <span className="terminal-cursor text-white"></span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`font-mono text-sm tracking-wider transition-all duration-200 relative py-1 ${
                    activeSection === item.href
                      ? "text-neon-green font-bold neon-glow-green"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {item.name}
                  {activeSection === item.href && (
                    <motion.span
                      layoutId="underline"
                      className="absolute left-0 bottom-0 w-full h-[2px] bg-neon-green shadow-[0_0_8px_#00FF88]"
                    />
                  )}
                </a>
              ))}
            </div>

            {/* Simulated Status */}
            <div className="flex items-center space-x-2 bg-neon-green/5 border border-neon-green/20 px-3 py-1.5 rounded-full font-mono text-[10px] text-neon-green">
              <span className="w-2 h-2 rounded-full bg-neon-green animate-ping"></span>
              <span className="font-bold">STATUS: ACTIVE_TESTING</span>
            </div>

            {/* Resume Button */}
            <a
              href="/portfolio/resume.pdf"
              download
              className="flex items-center space-x-2 bg-transparent hover:bg-neon-blue/10 text-neon-blue border border-neon-blue/40 hover:border-neon-blue px-4 py-2 rounded font-mono text-xs tracking-wider transition-all duration-300 font-bold shadow-[0_0_10px_rgba(0,191,255,0.05)] hover:shadow-[0_0_15px_rgba(0,191,255,0.2)]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>RESUME</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <a
              href="/portfolio/resume.pdf"
              download
              className="flex items-center bg-transparent border border-neon-blue/40 text-neon-blue p-2 rounded transition-all"
              title="Download Resume"
            >
              <Download className="w-4 h-4" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded text-neon-green hover:text-white hover:bg-neon-green/10 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#070707] border-b border-neon-green/10"
          >
            <div className="px-4 pt-2 pb-6 space-y-3 sm:px-3 font-mono">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`block px-3 py-2 rounded text-base font-medium tracking-wider transition-all ${
                    activeSection === item.href
                      ? "text-neon-green bg-neon-green/5 border-l-2 border-neon-green pl-4"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-4 border-t border-neon-green/10 px-3 flex flex-col space-y-3">
                <div className="flex items-center space-x-2 font-mono text-xs text-neon-green">
                  <span className="w-2 h-2 rounded-full bg-neon-green block animate-pulse"></span>
                  <span className="font-bold text-[10px]">SEC_GRID: ONLINE</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
