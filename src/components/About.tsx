"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldAlert, Target, Cpu, CheckCircle } from "lucide-react";
import profilePic from "../../public/images/photo.jpg";

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden z-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-wider text-white">
            <span className="text-neon-green">&lt;</span> ABOUT_ME <span className="text-neon-green">/&gt;</span>
          </h2>
          <div className="h-[2px] w-24 bg-neon-green mx-auto mt-2 shadow-[0_0_10px_#00FF88]"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Profile Image & Bio Statistics (Left Column) */}
          <div className="lg:col-span-5 flex flex-col items-center space-y-6">
            
            {/* Holographic Border Photo Container */}
            <div className="relative group">
              {/* Outer Glowing Rings */}
              <div className="absolute -inset-1 bg-gradient-to-r from-neon-green via-neon-blue to-neon-purple rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
              
              <div className="relative bg-[#0F0F0F] p-2 rounded-2xl border border-white/10 w-[280px] h-[340px] md:w-[300px] md:h-[360px] overflow-hidden">
                <Image
                  src={profilePic}
                  alt="Shijimol S Profile"
                  fill
                  sizes="(max-width: 768px) 280px, 300px"
                  priority
                  className="object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-500 transform hover:scale-105"
                />
                
                {/* HUD Scanline Element */}
                <div className="absolute inset-0 border border-neon-green/30 rounded-xl pointer-events-none"></div>
                <div className="absolute top-4 right-4 bg-black/80 border border-neon-green/50 px-2 py-0.5 rounded font-mono text-[9px] text-neon-green uppercase font-bold tracking-widest animate-pulse">
                  SEC_VERIFIED
                </div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="w-full max-w-[340px] bg-[#0F0F0F]/80 border border-white/5 rounded-lg p-4 font-mono text-xs space-y-2.5 shadow-md">
              <div className="flex justify-between items-center text-gray-500">
                <span>SUBJECT_ID:</span>
                <span className="text-white font-bold">SHIJIMOL_S_369</span>
              </div>
              <div className="flex justify-between items-center text-gray-500">
                <span>DEGREE:</span>
                <span className="text-neon-blue font-bold">BSc Cyber Forensics</span>
              </div>
              <div className="flex justify-between items-center text-gray-500">
                <span>DIPLOMA:</span>
                <span className="text-neon-purple font-bold">Ethical Hacking</span>
              </div>
              <div className="flex justify-between items-center text-gray-500">
                <span>VAPT_RATING:</span>
                <span className="text-neon-green font-bold">OPTIMAL</span>
              </div>
            </div>

          </div>

          {/* Description & Career Objective (Right Column) */}
          <div className="lg:col-span-7 space-y-6 text-left leading-relaxed">
            <h3 className="text-xl sm:text-2xl font-mono font-bold text-white flex items-center">
              <Cpu className="text-neon-blue w-5 h-5 mr-3" />
              Decrypted Profile Summary
            </h3>
            
            <p className="text-gray-300 text-sm sm:text-base">
              Hello! I&apos;m <strong className="text-white">Shijimol S</strong>, a Cyber Security professional with a Bachelor&apos;s degree in Cyber Forensics and an Advanced Diploma in Cyber Security & Ethical Hacking. 
            </p>

            <p className="text-gray-300 text-sm sm:text-base">
              My cybersecurity journey is driven by curiosity, continuous learning, and solving real-world security challenges. I enjoy analyzing attack surfaces, identifying vulnerabilities, and helping organizations improve their security posture using ethical hacking methodologies.
            </p>

            {/* Hands-on Intern Capabilities */}
            <div className="bg-[#0F0F0F]/40 border border-white/5 p-5 rounded-lg space-y-3">
              <h4 className="text-neon-green font-mono text-xs uppercase font-bold tracking-widest flex items-center">
                <ShieldAlert className="w-4 h-4 mr-2" />
                Internship VAPT Core Competencies
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-400 font-mono">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-3.5 h-3.5 text-neon-green flex-shrink-0" />
                  <span>Web App Penetration Testing</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-3.5 h-3.5 text-neon-green flex-shrink-0" />
                  <span>Android Security Assessments</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-3.5 h-3.5 text-neon-green flex-shrink-0" />
                  <span>Nessus Vulnerability Scan</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-3.5 h-3.5 text-neon-green flex-shrink-0" />
                  <span>Manual Vulnerability Validation</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-3.5 h-3.5 text-neon-green flex-shrink-0" />
                  <span>Incident Response Support</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-3.5 h-3.5 text-neon-green flex-shrink-0" />
                  <span>VAPT Report Writing</span>
                </li>
              </ul>
            </div>

            <p className="text-gray-300 text-sm sm:text-base">
              I continuously sharpen my skills through active participation in CTFs, security research, hands-on lab environments, and developing security automation tools.
            </p>
          </div>

        </div>

        {/* Career Objective - Full Width Glass Card */}
        <div className="mt-16">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full relative group overflow-hidden rounded-xl"
          >
            {/* Border glow */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-purple to-neon-blue rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-700"></div>
            
            <div className="relative glass-panel rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 border border-neon-purple/20">
              <div className="p-4 bg-neon-purple/10 border border-neon-purple/30 rounded-lg flex-shrink-0">
                <Target className="w-8 h-8 text-neon-purple animate-pulse" />
              </div>
              <div className="space-y-2 text-left">
                <h4 className="font-mono text-sm tracking-wider uppercase text-white font-bold flex items-center">
                  Career Objective
                  <span className="ml-2 w-1.5 h-3 bg-neon-purple animate-ping block rounded-full"></span>
                </h4>
                <p className="text-gray-300 text-sm sm:text-base italic leading-relaxed">
                  &ldquo;To obtain a challenging position as a Cyber Security Analyst or Penetration Tester where I can leverage my knowledge of vulnerability assessment, ethical hacking, and security testing to identify security risks, strengthen applications, and protect organizations against modern cyber threats while continuously learning emerging technologies.&rdquo;
                </p>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
