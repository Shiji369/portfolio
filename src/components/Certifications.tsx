"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, CheckSquare, Sparkles, Shield, Bookmark } from "lucide-react";

interface Certificate {
  title: string;
  issuer: string;
  year: string;
}

const certs: Certificate[] = [
  {
    title: "Fortinet Certified Associate in Cybersecurity",
    issuer: "Fortinet",
    year: "2026"
  },
  {
    title: "Fortinet Certified Fundamentals in Cybersecurity",
    issuer: "Fortinet",
    year: "2026"
  },
  {
    title: "NACTET Advanced Diploma in Cyber Security & Ethical Hacking",
    issuer: "National Academy for Computer Training & Education (NACTET)",
    year: "2025"
  }
];

const interests = [
  "Ethical Hacking",
  "VAPT",
  "Web Security",
  "Android Security",
  "API Security",
  "Network Security",
  "AI in Cybersecurity",
  "Security Automation",
  "Threat Hunting",
  "Security Research"
];

const highlights = [
  "Cyber Forensics Graduate",
  "Advanced Diploma in Cyber Security",
  "Web Pentesting Experience",
  "Android Security Experience",
  "Manual & Automated VAPT",
  "Network Security Auditing",
  "Industry Security Tools Proficiency",
  "AI Security Projects Developer",
  "Security Research Contributor",
  "Continuous Learner (CTFs & Labs)"
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden z-20 bg-[#070707]/30 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Certifications (Left Column - 6 Cols) */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-mono tracking-wider text-white">
                <span className="text-neon-green">&lt;</span> CERTIFICATIONS <span className="text-neon-green">/&gt;</span>
              </h2>
              <div className="h-[2px] w-20 bg-neon-green mt-2 shadow-[0_0_8px_#00FF88]"></div>
            </div>

            <div className="space-y-4">
              {certs.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="relative group overflow-hidden rounded-lg"
                >
                  {/* Subtle hover background highlight */}
                  <div className="absolute inset-0 bg-gradient-to-r from-neon-green/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  <div className="relative bg-[#0F0F0F] border border-white/5 rounded-lg p-5 group-hover:border-neon-green/20 transition-all duration-300 flex items-start gap-4">
                    <div className="p-3 bg-neon-green/5 border border-neon-green/20 rounded-lg text-neon-green group-hover:bg-neon-green group-hover:text-black transition-all duration-300">
                      <Award className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-mono text-sm sm:text-base font-bold text-white leading-tight">
                        {cert.title}
                      </h3>
                      <div className="flex items-center space-x-2 font-mono text-[10px] text-gray-500">
                        <span className="text-neon-green">{cert.issuer}</span>
                        <span>•</span>
                        <span>{cert.year}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Highlights & Interests (Right Column - 6 Cols) */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-mono tracking-wider text-white">
                <span className="text-neon-blue">&lt;</span> OVERVIEW_SUMMARY <span className="text-neon-blue">/&gt;</span>
              </h2>
              <div className="h-[2px] w-20 bg-neon-blue mt-2 shadow-[0_0_8px_#00BFFF]"></div>
            </div>

            {/* Highlights Grid */}
            <div className="bg-[#0F0F0F] border border-white/5 rounded-lg p-6 space-y-4">
              <h3 className="font-mono text-xs text-neon-blue uppercase tracking-widest font-bold flex items-center mb-2">
                <Shield className="w-4 h-4 mr-2" />
                Professional Highlights
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-gray-300">
                {highlights.map((high, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center space-x-2 font-mono"
                  >
                    <CheckSquare className="w-4 h-4 text-neon-blue flex-shrink-0" />
                    <span>{high}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Areas of Interest */}
            <div className="space-y-4">
              <h3 className="font-mono text-xs text-neon-purple uppercase tracking-widest font-bold flex items-center">
                <Bookmark className="w-4 h-4 mr-2" />
                Areas of Interest
              </h3>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, idx) => (
                  <motion.span
                    key={idx}
                    whileHover={{ scale: 1.05 }}
                    className="font-mono text-xs bg-neon-purple/10 border border-neon-purple/30 hover:border-neon-purple text-neon-purple hover:bg-neon-purple/20 px-3 py-1.5 rounded transition-all duration-300 cursor-default"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
