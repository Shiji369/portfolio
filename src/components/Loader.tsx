"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const terminalLines = [
  { text: "ssh shijimol@portfolio.sec -p 2026", type: "input" },
  { text: "ECDSA key fingerprint is SHA256:vapt-shijimols-key-2026-auth.", type: "system" },
  { text: "Connecting to secure mainframe...", type: "system" },
  { text: "[+] Connection established.", type: "success" },
  { text: "[*] Initializing VAPT diagnostic scanners...", type: "info" },
  { text: "    -> OWASP Top 10 rule validation ... OK", type: "success" },
  { text: "    -> Port scan: 80, 443, 8080 open ... OK", type: "success" },
  { text: "    -> Nessus automated checks ... 100% COMPLETE", type: "success" },
  { text: "[*] Decrypting portfolio metadata...", type: "info" },
  { text: "    [========================================] 100%", type: "success" },
  { text: "[+] Access Granted. Profile initialized.", type: "success" }
];

export default function Loader({ onFinish }: { onFinish: () => void }) {
  const [displayedLines, setDisplayedLines] = useState<typeof terminalLines>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < terminalLines.length) {
      const delay = terminalLines[currentIndex].type === "input" ? 400 : 250;
      const timer = setTimeout(() => {
        setDisplayedLines((prev) => [...prev, terminalLines[currentIndex]]);
        setCurrentIndex((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(timer);
    } else {
      const finishTimer = setTimeout(() => {
        onFinish();
      }, 1000);
      return () => clearTimeout(finishTimer);
    }
  }, [currentIndex, onFinish]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, y: -20, transition: { duration: 0.6, ease: "easeInOut" } }}
        className="fixed inset-0 bg-[#070707] z-[9999] flex flex-col items-center justify-center p-4 crt-effect scanline"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-2xl bg-[#0F0F0F] rounded-lg border border-neon-green/30 p-6 font-mono text-xs sm:text-sm text-neon-green shadow-[0_0_30px_rgba(0,255,136,0.1)] relative overflow-hidden"
        >
          {/* Terminal Header */}
          <div className="flex items-center justify-between border-b border-neon-green/10 pb-3 mb-4 text-neon-green/50">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 block"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 block"></span>
              <span className="w-3 h-3 rounded-full bg-neon-green/80 block"></span>
              <span className="ml-2 text-[10px] tracking-widest font-bold">SECURITY_HANDSHAKE.EXE</span>
            </div>
            <span className="text-[10px] uppercase font-bold text-neon-blue/60">SYS_SEC_V2.0</span>
          </div>

          {/* Terminal Content */}
          <div className="space-y-2 max-h-[350px] overflow-y-auto leading-relaxed">
            {displayedLines.map((line, idx) => {
              if (line.type === "input") {
                return (
                  <div key={idx} className="flex items-center">
                    <span className="text-neon-blue mr-2">shijimol@kali:~$</span>
                    <span className="text-white font-bold">{line.text}</span>
                  </div>
                );
              }
              if (line.type === "success") {
                return (
                  <div key={idx} className="text-neon-green font-semibold">
                    {line.text}
                  </div>
                );
              }
              if (line.type === "info") {
                return (
                  <div key={idx} className="text-neon-blue font-semibold">
                    {line.text}
                  </div>
                );
              }
              return <div key={idx} className="text-neon-green/85">{line.text}</div>;
            })}
            {currentIndex < terminalLines.length && (
              <div className="flex items-center text-white">
                {terminalLines[currentIndex]?.type === "input" && (
                  <span className="text-neon-blue mr-2">shijimol@kali:~$</span>
                )}
                <span className="terminal-cursor"></span>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
