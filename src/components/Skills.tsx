"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Wrench, Code, Layers, Server, Brain, Check } from "lucide-react";

interface SkillItem {
  name: string;
  level: number; // percentage
  desc?: string;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: SkillItem[];
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const categories: SkillCategory[] = [
    {
      title: "Security Domains",
      icon: <Shield className="w-4 h-4" />,
      skills: [
        { name: "Web Application Pentesting", level: 90, desc: "OWASP Top 10 validation, intercepting proxies, session hijacking checks" },
        { name: "Android Application Security", level: 85, desc: "Static & dynamic analysis, reverse engineering APKs, MobSF audits" },
        { name: "API Security Testing", level: 80, desc: "REST/GraphQL API audits, authorization bypass checks, token analysis" },
        { name: "Network Penetration Testing", level: 75, desc: "Port mapping, protocol exploitation, service scanning, firewall evasion" },
        { name: "Vulnerability Assessment", level: 90, desc: "Automated scanning, compliance checking, vulnerability lifecycle" },
        { name: "Security Research", level: 85, desc: "Threat vectors, exploit analysis, blockchain threat modeling" }
      ]
    },
    {
      title: "Security Tools",
      icon: <Wrench className="w-4 h-4" />,
      skills: [
        { name: "Burp Suite Pro", level: 90, desc: "Intruder, repeater, extensions, custom active scan rules" },
        { name: "Nmap", level: 85, desc: "Advanced scripting engine (NSE), firewall checks, OS detection" },
        { name: "Kali Linux", level: 95, desc: "Primary auditing OS, toolchain configuration, custom scripts" },
        { name: "Metasploit Framework", level: 80, desc: "Exploit execution, payload customization, post-exploitation" },
        { name: "Nessus Professional", level: 85, desc: "Automated network scans, policy configurations, reporting" },
        { name: "Nikto", level: 80, desc: "Quick CGI scanning, web server configuration diagnostics" },
        { name: "MobSF & Frida", level: 85, desc: "Android binary reverse engineering & runtime hooking/instrumentation" }
      ]
    },
    {
      title: "Programming",
      icon: <Code className="w-4 h-4" />,
      skills: [
        { name: "Python", level: 85, desc: "Exploit scripting, security automations, ML phishing models" },
        { name: "Bash Scripting", level: 90, desc: "Recon workflow automation, tool integrations" },
        { name: "SQL", level: 80, desc: "Database structures, injection payload testing, data exfiltration" },
        { name: "HTML & CSS", level: 85, desc: "Secure front-end designs, cross-site scripting (XSS) analysis" }
      ]
    },
    {
      title: "Platforms & Virtualization",
      icon: <Server className="w-4 h-4" />,
      skills: [
        { name: "Linux (Ubuntu / Parrot OS)", level: 90, desc: "Security architecture, file permissions, shell access" },
        { name: "VirtualBox & VMware", level: 95, desc: "Sandboxed lab setup, snapshot control, target isolation" },
        { name: "Genymotion & Emulators", level: 85, desc: "Virtual Android environments for runtime exploit checks" },
        { name: "Windows OS Auditing", level: 80, desc: "Security policies, registry check, local security authority audits" }
      ]
    },
    {
      title: "Concepts & Soft Skills",
      icon: <Brain className="w-4 h-4" />,
      skills: [
        { name: "OWASP Top 10 Framework", level: 95, desc: "Deep understanding of web vulnerabilities & remediation paths" },
        { name: "Manual VAPT Validation", level: 90, desc: "Eliminating false positives, validating scanner findings" },
        { name: "Analytical thinking & Debugging", level: 90, desc: "Problem solving, dissecting logic code paths" },
        { name: "Collaboration & Report writing", level: 90, desc: "Detailed executive-level security reports" }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden z-20 bg-[#070707]/30 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-wider text-white">
            <span className="text-neon-green">&lt;</span> CAPABILITIES_MATRIX <span className="text-neon-green">/&gt;</span>
          </h2>
          <div className="h-[2px] w-24 bg-neon-green mx-auto mt-2 shadow-[0_0_10px_#00FF88]"></div>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center space-x-2 font-mono text-xs sm:text-sm px-4 py-2.5 rounded border transition-all duration-300 ${
                activeTab === idx
                  ? "bg-neon-green/10 border-neon-green text-neon-green shadow-[0_0_12px_rgba(0,255,136,0.2)] font-bold"
                  : "bg-[#0F0F0F] border-white/5 text-gray-400 hover:border-gray-700 hover:text-white"
              }`}
            >
              {cat.icon}
              <span>{cat.title.toUpperCase()}</span>
            </button>
          ))}
        </div>

        {/* Selected Category Skill Matrix Grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto text-left"
        >
          {categories[activeTab].skills.map((skill, index) => (
            <div
              key={index}
              className="bg-[#0F0F0F] border border-white/5 rounded-lg p-5 hover:border-neon-green/20 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Skill Name & Level */}
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-mono text-sm sm:text-base font-bold text-white tracking-wide">
                    {skill.name}
                  </h3>
                  <span className="font-mono text-xs font-bold text-neon-green">
                    {skill.level}%
                  </span>
                </div>

                {/* Skill Description */}
                {skill.desc && (
                  <p className="text-gray-400 text-xs font-mono leading-relaxed mb-4">
                    {skill.desc}
                  </p>
                )}
              </div>

              {/* Progress Bar Container */}
              <div className="relative w-full h-2 bg-[#1b1b1b] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-neon-green to-neon-blue rounded-full shadow-[0_0_8px_#00FF88]"
                />
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
