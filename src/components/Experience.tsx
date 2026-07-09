"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Calendar, MapPin, Briefcase } from "lucide-react";

interface Job {
  role: string;
  company: string;
  location: string;
  duration?: string;
  responsibilities: string[];
}

const experiences: Job[] = [
  {
    role: "Cybersecurity Intern",
    company: "Synnefo Solutions",
    location: "Kochi, Kerala",
    duration: "March 2026",
    responsibilities: [
      "Performed Web Application Penetration Testing to find OWASP Top 10 vulnerabilities.",
      "Conducted Android Application Security Testing & vulnerability audits using static/dynamic methods.",
      "Set up and analyzed automated vulnerability assessments using Nessus and Nikto.",
      "Validated findings manually to eliminate false positives and prepared detailed VAPT remediation reports.",
      "Assisted with incident response analysis and threat detection tasks."
    ]
  },
  {
    role: "Blockchain Security Research Intern",
    company: "Kerala Police Academy",
    location: "Thrissur, Kerala",
    duration: "May 2024",
    responsibilities: [
      "Researched Cyber Security aspects, architectural standards, and threat landscapes of Blockchain Technology.",
      "Analyzed security vectors of decentralized ledgers and potential threat vectors in ledger execution.",
      "Developed comprehensive documentation on blockchain security standards and architecture.",
      "Prepared final academic internship report detailing security vulnerabilities in blockchain node structures."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden z-20 bg-[#070707]/30 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-wider text-white">
            <span className="text-neon-blue">&lt;</span> EXPERIENCE_LOG <span className="text-neon-blue">/&gt;</span>
          </h2>
          <div className="h-[2px] w-24 bg-neon-blue mx-auto mt-2 shadow-[0_0_10px_#00BFFF]"></div>
        </div>

        {/* Timeline container */}
        <div className="relative border-l border-neon-blue/20 max-w-4xl mx-auto pl-6 sm:pl-10 space-y-12">
          
          {/* Loop over experiences */}
          {experiences.map((job, index) => (
            <motion.div
              key={index}
              initial={{ x: -30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Animated node dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1 bg-[#0B0B0B] border-2 border-neon-blue rounded-full p-1.5 z-30 group-hover:bg-neon-blue transition-all duration-300 shadow-[0_0_8px_#00BFFF]">
                <Briefcase className="w-3.5 h-3.5 text-neon-blue group-hover:text-black transition-colors" />
              </div>

              {/* Glass Card */}
              <div className="relative glass-panel rounded-lg p-6 hover:border-neon-blue/30 transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                
                {/* Glow bar */}
                <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-neon-blue/30 group-hover:bg-neon-blue transition-colors rounded-l"></div>

                {/* Job header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-white font-mono group-hover:text-neon-blue transition-colors">
                      {job.role}
                    </h3>
                    <div className="text-gray-400 font-mono text-xs flex flex-wrap items-center gap-4 mt-1">
                      <span className="text-neon-blue font-bold">{job.company}</span>
                      <span className="flex items-center text-gray-500">
                        <MapPin className="w-3.5 h-3.5 mr-1" />
                        {job.location}
                      </span>
                    </div>
                  </div>
                  
                  {job.duration && (
                    <div className="flex items-center font-mono text-xs text-neon-blue bg-neon-blue/10 border border-neon-blue/20 px-3 py-1 rounded-full w-fit">
                      <Calendar className="w-3.5 h-3.5 mr-1.5" />
                      {job.duration}
                    </div>
                  )}
                </div>

                {/* Job responsibilities */}
                <ul className="space-y-2 text-sm text-gray-300">
                  {job.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-neon-blue mr-2 font-mono select-none font-bold">[*]</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
