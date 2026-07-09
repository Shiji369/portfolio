"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, BookOpen, School } from "lucide-react";

interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  details?: string[];
}

const educationHistory: EducationItem[] = [
  {
    degree: "Advanced Diploma in Cyber Security & Ethical Hacking",
    institution: "Synnefo Solutions, Kochi",
    duration: "June 2025 – Present",
    details: [
      "Specialized coursework in Ethical Hacking, Web Application Security, Android Application Security, and API Security Testing.",
      "Hands-on training in Network Penetration Testing and VAPT methodology."
    ]
  },
  {
    degree: "Bachelor of Science in Cyber Forensics",
    institution: "School of Technology and Applied Sciences (STAS), Mahatma Gandhi University",
    duration: "June 2022 – March 2025",
    details: [
      "Comprehensive study of Digital Forensics, Network Forensics, Mobile Forensics, and IT Law.",
      "Acquired solid fundamental knowledge of database structures, security protocols, and operating systems."
    ]
  }
];

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden z-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-wider text-white">
            <span className="text-neon-purple">&lt;</span> EDUCATION_HISTORY <span className="text-neon-purple">/&gt;</span>
          </h2>
          <div className="h-[2px] w-24 bg-neon-purple mx-auto mt-2 shadow-[0_0_10px_#7F5AF0]"></div>
        </div>

        {/* Timeline container */}
        <div className="relative border-l border-neon-purple/20 max-w-4xl mx-auto pl-6 sm:pl-10 space-y-12">
          
          {educationHistory.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ x: -30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Animated node dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1 bg-[#0B0B0B] border-2 border-neon-purple rounded-full p-1.5 z-30 group-hover:bg-neon-purple transition-all duration-300 shadow-[0_0_8px_#7F5AF0]">
                <GraduationCap className="w-3.5 h-3.5 text-neon-purple group-hover:text-black transition-colors" />
              </div>

              {/* Glass Card */}
              <div className="relative glass-panel rounded-lg p-6 hover:border-neon-purple/30 transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                
                {/* Glow bar */}
                <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-neon-purple/30 group-hover:bg-neon-purple transition-colors rounded-l"></div>

                {/* Card Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-white font-mono group-hover:text-neon-purple transition-colors">
                      {edu.degree}
                    </h3>
                    <div className="text-gray-400 font-mono text-xs flex items-center mt-1">
                      <School className="w-3.5 h-3.5 mr-1 text-neon-purple" />
                      <span>{edu.institution}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center font-mono text-xs text-neon-purple bg-neon-purple/10 border border-neon-purple/20 px-3 py-1 rounded-full w-fit">
                    <Calendar className="w-3.5 h-3.5 mr-1.5" />
                    {edu.duration}
                  </div>
                </div>

                {/* Details */}
                {edu.details && (
                  <ul className="space-y-2 text-sm text-gray-300">
                    {edu.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-neon-purple mr-2 font-mono select-none font-bold">::</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
