"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, ShieldCheck, Terminal, BrainCircuit, Activity } from "lucide-react";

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

interface Project {
  title: string;
  desc: string;
  icon: React.ReactNode;
  tech: string[];
  features: string[];
  githubUrl: string;
  demoUrl?: string;
  accent: string; // colors like neon-green, neon-blue, neon-purple
}

const projectsData: Project[] = [
  {
    title: "Automated Subdomain Enumeration Tool",
    desc: "Developed a Bash automation script integrating Assetfinder, Sublist3r, and Httprobe to automate reconnaissance and identify live subdomains efficiently during the recon phase.",
    icon: <Terminal className="w-6 h-6 text-neon-green" />,
    tech: ["Bash", "Assetfinder", "Sublist3r", "Httprobe", "Kali Linux"],
    features: [
      "Automated Active/Passive Recon",
      "Httprobe Live Host Filtering",
      "Saves outputs in organized directory trees",
      "Reduces manual analysis time by 70%"
    ],
    githubUrl: "https://github.com/Shiji369",
    demoUrl: "#",
    accent: "neon-green"
  },
  {
    title: "AI Powered Phishing Detection",
    desc: "Created a Machine Learning and Natural Language Processing (NLP) based phishing email and URL checker capable of identifying fake senders, spoofed links, and mail contents in real time.",
    icon: <BrainCircuit className="w-6 h-6 text-neon-blue" />,
    tech: ["Python", "Machine Learning", "NLP", "Scikit-Learn"],
    features: [
      "NLP Email Text Analysis",
      "URL & Domain Reputational Scans",
      "Metadata Header Inspections",
      "Real-time Phishing Likelihood scoring"
    ],
    githubUrl: "https://github.com/Shiji369",
    demoUrl: "#",
    accent: "neon-blue"
  },
  {
    title: "Machine Learning Intrusion Detection",
    desc: "Developed an intelligent intrusion detection system capable of monitoring network interface traffic and classifying anomalies, suspicious payload structures, and DDoS signatures.",
    icon: <Activity className="w-6 h-6 text-neon-purple" />,
    tech: ["Python", "Machine Learning", "Pandas", "Scikit-Learn"],
    features: [
      "Live Network Traffic Listening",
      "K-Nearest Neighbors Anomaly Classification",
      "Suspicious Packet Alert Triggers",
      "Structured Incident Logs"
    ],
    githubUrl: "https://github.com/Shiji369",
    demoUrl: "#",
    accent: "neon-purple"
  }
];

function TiltCard({ project }: { project: Project }) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    // Normalize coordinates (-1 to 1)
    const px = x / (box.width / 2);
    const py = y / (box.height / 2);

    // Limit rotation to maximum 8 degrees
    setRotation({ x: px * 8, y: -py * 8 });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setRotation({ x: 0, y: 0 });
  };

  const handleDemoClick = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>, title: string) => {
    if (project.demoUrl === "#") {
      e.preventDefault();
      alert(`[DEMO_NOTICE]: The live demonstration for '${title}' is currently running inside private sandboxed labs. Source code is available on GitHub.`);
    }
  };

  const accentColorClass = 
    project.accent === "neon-green" 
      ? "group-hover:border-neon-green/30" 
      : project.accent === "neon-blue" 
      ? "group-hover:border-neon-blue/30" 
      : "group-hover:border-neon-purple/30";

  const glowBorderClass =
    project.accent === "neon-green"
      ? "hover:shadow-[0_0_20px_rgba(0,255,136,0.12)]"
      : project.accent === "neon-blue"
      ? "hover:shadow-[0_0_20px_rgba(0,191,255,0.12)]"
      : "hover:shadow-[0_0_20px_rgba(127,90,240,0.12)]";

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: hovered 
          ? `perspective(1000px) rotateX(${rotation.y}deg) rotateY(${rotation.x}deg) scale3d(1.015, 1.015, 1.015)`
          : `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
        transition: hovered ? "none" : "transform 0.4s ease-out, shadow 0.4s ease-out"
      }}
      className={`relative bg-[#0F0F0F] rounded-lg p-6 border border-white/5 flex flex-col justify-between h-full group ${accentColorClass} ${glowBorderClass} transition-colors duration-300`}
    >
      <div>
        {/* Card Title & Icon */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2.5 bg-white/5 rounded-lg border border-white/5">
            {project.icon}
          </div>
          <h3 className="text-base sm:text-lg font-bold font-mono text-white group-hover:text-white transition-colors text-left leading-snug">
            {project.title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-gray-400 text-xs sm:text-sm leading-relaxed text-left mb-5">
          {project.desc}
        </p>

        {/* Features list */}
        <div className="space-y-2 mb-6">
          <h4 className="text-[10px] font-mono text-gray-500 font-bold uppercase tracking-wider text-left">
            Core Features
          </h4>
          <ul className="space-y-1.5 font-mono text-xs text-gray-300 text-left">
            {project.features.map((feat, idx) => (
              <li key={idx} className="flex items-center space-x-2">
                <ShieldCheck className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                <span className="truncate">{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        {/* Tech Badges */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tech.map((t, idx) => (
            <span
              key={idx}
              className="font-mono text-[9px] font-bold bg-[#141414] border border-white/10 px-2 py-0.5 rounded text-gray-400"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center space-x-3 border-t border-white/5 pt-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center space-x-2 font-mono text-xs bg-[#141414] border border-white/10 hover:border-white/30 text-gray-300 hover:text-white px-3 py-2.5 rounded transition-all duration-300"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>SOURCE_CODE</span>
          </a>
          <a
            href={project.demoUrl}
            onClick={(e) => handleDemoClick(e, project.title)}
            className="flex-1 flex items-center justify-center space-x-2 font-mono text-xs bg-transparent border border-neon-blue/20 hover:border-neon-blue text-neon-blue hover:bg-neon-blue/5 px-3 py-2.5 rounded transition-all duration-300 shadow-[0_0_10px_rgba(0,191,255,0.02)]"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>LIVE_DEMO</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden z-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-wider text-white">
            <span className="text-neon-purple">&lt;</span> RECON_PROJECTS <span className="text-neon-purple">/&gt;</span>
          </h2>
          <div className="h-[2px] w-24 bg-neon-purple mx-auto mt-2 shadow-[0_0_10px_#7F5AF0]"></div>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <TiltCard project={project} />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
