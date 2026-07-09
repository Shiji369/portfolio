"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Mail, Terminal as TermIcon, Shield, ArrowRight, Download } from "lucide-react";
import confetti from "canvas-confetti";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const roles = [
  "Cyber Security Analyst",
  "Penetration Tester",
  "VAPT Enthusiast",
  "Ethical Hacker",
  "Security Researcher"
];

interface HistoryItem {
  text: string;
  type: "input" | "output" | "error" | "success" | "warning" | "info";
}

export default function Hero() {
  // Typing animation state
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  // Terminal state
  const [inputVal, setInputVal] = useState("");
  const [terminalHistory, setTerminalHistory] = useState<HistoryItem[]>([
    { text: "System initialized. Welcome to secure shell. Type 'help' for options.", type: "success" },
  ]);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Effect for typing role rotation
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const handleType = () => {
      const fullText = roles[roleIndex];
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullText) {
          // Pause at the end
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, typingSpeed]);

  // Scroll terminal to bottom
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [terminalHistory]);

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    const newHistory: HistoryItem[] = [
      ...terminalHistory,
      { text: `guest@portfolio:~$ ${inputVal}`, type: "input" }
    ];

    setInputVal("");

    switch (cmd) {
      case "help":
        newHistory.push(
          { text: "Available commands:", type: "info" },
          { text: "  about    - Brief biography of Shijimol S", type: "success" },
          { text: "  skills   - List core cybersecurity skillsets", type: "success" },
          { text: "  contact  - Show secure communication channels", type: "success" },
          { text: "  exploit  - Run custom penetration testing suite simulation", type: "warning" },
          { text: "  clear    - Clear console display", type: "success" }
        );
        break;
      case "about":
        newHistory.push(
          { text: "Subject: Shijimol S", type: "info" },
          { text: "Education: BSc in Cyber Forensics, Adv Diploma in Ethical Hacking.", type: "success" },
          { text: "Mission: Identifying vulnerabilities & securing assets.", type: "success" }
        );
        break;
      case "skills":
        newHistory.push(
          { text: "Core Toolsets:", type: "info" },
          { text: "  [*] Pentesting: Kali Linux, Burp Suite, Nmap, Metasploit", type: "success" },
          { text: "  [*] Assessment: Nessus, Nikto, MobSF, Frida", type: "success" },
          { text: "  [*] Languages: Python, Bash, SQL, HTML", type: "success" }
        );
        break;
      case "contact":
        newHistory.push(
          { text: "Secure channels loaded:", type: "info" },
          { text: "  Email: shijimols36@gmail.com", type: "success" },
          { text: "  Phone: +91 9207363115", type: "success" },
          { text: "  GitHub: https://github.com/Shiji369", type: "success" }
        );
        break;
      case "clear":
        setTerminalHistory([]);
        return;
      case "exploit":
        newHistory.push(
          { text: "[*] Injecting payload into staging environment...", type: "warning" },
          { text: "[*] Port scanning 127.0.0.1 ... 22, 80, 443 OPEN", type: "info" },
          { text: "[*] Triggering buffer overflow in stack register...", type: "warning" },
          { text: "[+] Shell spawned. Root level privileges acquired!", type: "success" },
          { text: "System exploited successfully! Enjoy the confetti.", type: "success" }
        );
        // Fire confetti
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.8 },
          colors: ["#00FF88", "#00BFFF", "#7F5AF0"]
        });
        break;
      default:
        newHistory.push({ text: `bash: command not found: ${cmd}. Type 'help' for available commands.`, type: "error" });
        break;
    }

    setTerminalHistory(newHistory);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const topOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Intro Block (Left Column) */}
        <div className="lg:col-span-7 space-y-6 text-left">
          {/* Status Alert */}
          <div className="inline-flex items-center space-x-2 bg-neon-green/10 border border-neon-green/30 px-3 py-1 rounded-full text-xs font-mono text-neon-green">
            <Shield className="w-4 h-4 animate-pulse" />
            <span className="font-bold tracking-wider uppercase">PORTFOLIO SHELL v2026.07</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
            Hi, I&apos;m <span className="text-neon-green neon-glow-green">Shijimol S</span>
          </h1>

          <div className="h-10 md:h-12 flex items-center">
            <span className="font-mono text-lg sm:text-2xl md:text-3xl font-bold text-neon-blue">
              &gt; {currentText}
              <span className="terminal-cursor text-neon-blue"></span>
            </span>
          </div>

          <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
            I&apos;m passionate about identifying vulnerabilities, strengthening application security, and helping organizations stay protected against evolving cyber threats through ethical hacking and security research.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="/portfolio/resume.pdf"
              download
              className="flex items-center space-x-2 bg-neon-green text-black font-bold font-mono text-sm px-6 py-3.5 rounded hover:bg-[#00E577] transition-all duration-300 shadow-[0_0_15px_rgba(0,255,136,0.3)] hover:shadow-[0_0_25px_rgba(0,255,136,0.5)] transform hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4" />
              <span>DOWNLOAD RESUME</span>
            </a>
            <button
              onClick={() => scrollToSection("projects")}
              className="flex items-center space-x-2 bg-[#121212] text-white border border-gray-800 font-bold font-mono text-sm px-6 py-3.5 rounded hover:border-neon-blue hover:text-neon-blue transition-all duration-300 shadow-md hover:shadow-[0_0_15px_rgba(0,191,255,0.2)] transform hover:-translate-y-0.5"
            >
              <span>VIEW PROJECTS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="flex items-center space-x-2 bg-transparent text-gray-400 hover:text-white font-mono text-sm px-4 py-3 transition-colors"
            >
              <span>Contact Info</span>
            </button>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-6 pt-4">
            <a
              href="https://linkedin.com/in/shijimol-s-72485936b"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-neon-green transition-colors p-1"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-6 h-6" />
            </a>
            <a
              href="https://github.com/Shiji369"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-neon-green transition-colors p-1"
              title="GitHub Profile"
            >
              <GithubIcon className="w-6 h-6" />
            </a>
            <a
              href="mailto:shijimols36@gmail.com"
              className="text-gray-400 hover:text-neon-green transition-colors p-1"
              title="Email Address"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>
        </div>

        {/* Terminal Widget (Right Column) */}
        <div className="lg:col-span-5 w-full">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="w-full bg-[#0F0F0F] rounded-lg border border-neon-blue/20 shadow-[0_0_25px_rgba(0,191,255,0.06)] overflow-hidden font-mono flex flex-col h-[350px] md:h-[400px] relative text-left"
          >
            {/* Terminal Header */}
            <div className="flex items-center justify-between bg-[#141414] px-4 py-3 border-b border-white/5 text-xs text-gray-500 select-none">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/70 block"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70 block"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/70 block"></span>
                <span className="pl-1 text-gray-400 text-[10px] tracking-wider uppercase font-bold">SECURE_SHELL v1.4</span>
              </div>
              <div className="flex items-center space-x-1">
                <TermIcon className="w-3.5 h-3.5 text-neon-blue" />
                <span className="text-[10px] font-bold text-neon-blue/80">INTERACTIVE</span>
              </div>
            </div>

            {/* Terminal Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-2 text-xs md:text-sm">
              {terminalHistory.map((item, index) => (
                <div key={index} className="leading-relaxed">
                  {item.type === "input" && (
                    <div className="flex items-start">
                      <span className="text-neon-blue mr-2 font-bold select-none">guest@portfolio:~$</span>
                      <span className="text-white break-all">{item.text.replace("guest@portfolio:~$ ", "")}</span>
                    </div>
                  )}
                  {item.type === "success" && <div className="text-neon-green">{item.text}</div>}
                  {item.type === "info" && <div className="text-neon-blue font-semibold">{item.text}</div>}
                  {item.type === "warning" && <div className="text-neon-purple font-semibold">{item.text}</div>}
                  {item.type === "error" && <div className="text-red-400 font-semibold">{item.text}</div>}
                </div>
              ))}
              <div ref={terminalEndRef} />
            </div>

            {/* Terminal Input Form */}
            <form onSubmit={handleTerminalSubmit} className="bg-[#121212] border-t border-white/5 px-4 py-3 flex items-center">
              <span className="text-neon-blue font-bold text-xs md:text-sm mr-2 select-none">guest@portfolio:~$</span>
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="type 'help'..."
                className="flex-1 bg-transparent text-white border-none outline-none font-mono text-xs md:text-sm focus:ring-0 p-0 placeholder-gray-600"
              />
            </form>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
