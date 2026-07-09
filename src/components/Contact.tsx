"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Copy, Check, Send, Download, SendHorizontal, MessageSquareCode } from "lucide-react";
import confetti from "canvas-confetti";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitLogs, setSubmitLogs] = useState<string[]>([]);
  const [success, setSuccess] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("shijimols36@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setSubmitLogs([]);
    setSuccess(false);

    // Simulate cyber packet transmit logs
    const logs = [
      "[INFO] Resolving endpoint SMTP pathways...",
      "[INFO] Establishing secure TLS 1.3 socket tunnel...",
      "[INFO] Encrypting payload with RSA-4096 crypt...",
      "[SUCCESS] Handshake verified. Transmitting secure message pack...",
      "[SUCCESS] Packet delivered to shijimols36@gmail.com!"
    ];

    for (let i = 0; i < logs.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setSubmitLogs((prev) => [...prev, logs[i]]);
    }

    setIsSubmitting(false);
    setSuccess(true);
    setFormData({ name: "", email: "", message: "" });
    
    // Confetti!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#00FF88", "#00BFFF", "#7F5AF0"]
    });
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden z-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-wider text-white">
            <span className="text-neon-green">&lt;</span> SECURE_COMMUNICATION <span className="text-neon-green">/&gt;</span>
          </h2>
          <div className="h-[2px] w-24 bg-neon-green mx-auto mt-2 shadow-[0_0_10px_#00FF88]"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Contact Details (Left - 5 Cols) */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <h3 className="text-xl font-bold font-mono text-white flex items-center">
              <MessageSquareCode className="text-neon-blue w-5 h-5 mr-3" />
              Direct Node Access
            </h3>
            
            <p className="text-gray-400 text-sm leading-relaxed">
              If you have any questions, want to discuss vulnerability audits, pentesting collaborations, or are looking to hire a security specialist, feel free to establish connection through any node below.
            </p>

            <div className="space-y-4 pt-4">
              
              {/* Contact Card 1: Name & Location */}
              <div className="bg-[#0F0F0F] border border-white/5 rounded-lg p-4 flex items-center space-x-4">
                <div className="p-3 bg-neon-blue/5 border border-neon-blue/20 rounded-lg text-neon-blue">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-mono text-xs text-gray-500 font-bold uppercase tracking-wider">Location</h4>
                  <p className="text-white text-sm font-semibold">Pathanamthitta, Kerala, India</p>
                </div>
              </div>

              {/* Contact Card 2: Email */}
              <div className="bg-[#0F0F0F] border border-white/5 rounded-lg p-4 flex items-center justify-between group">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-neon-green/5 border border-neon-green/20 rounded-lg text-neon-green">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-mono text-xs text-gray-500 font-bold uppercase tracking-wider">Secure Email</h4>
                    <p className="text-white text-sm font-semibold break-all">shijimols36@gmail.com</p>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 text-gray-500 hover:text-neon-green transition-all"
                  title="Copy email address"
                >
                  {copied ? <Check className="w-4 h-4 text-neon-green" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Contact Card 3: Phone */}
              <div className="bg-[#0F0F0F] border border-white/5 rounded-lg p-4 flex items-center space-x-4">
                <div className="p-3 bg-neon-purple/5 border border-neon-purple/20 rounded-lg text-neon-purple">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-mono text-xs text-gray-500 font-bold uppercase tracking-wider">Hotline</h4>
                  <p className="text-white text-sm font-semibold">+91 9207363115</p>
                </div>
              </div>

            </div>

            {/* Quick Actions (WhatsApp & Resume) */}
            <div className="flex flex-wrap gap-3 pt-4">
              <a
                href="https://wa.me/919207363115?text=Hi%20Shijimol,%20I%20visited%20your%20portfolio."
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center space-x-2 bg-[#25D366]/10 border border-[#25D366]/40 hover:border-[#25D366] text-[#25D366] hover:bg-[#25D366]/20 px-4 py-3 rounded font-mono text-xs tracking-wider transition-all duration-300 font-bold shadow-[0_0_10px_rgba(37,211,102,0.05)]"
              >
                <span>WHATSAPP_CONNECT</span>
              </a>
              <a
                href="/portfolio/resume.pdf"
                download
                className="flex-1 flex items-center justify-center space-x-2 bg-transparent border border-neon-blue/40 hover:border-neon-blue text-neon-blue hover:bg-neon-blue/5 px-4 py-3 rounded font-mono text-xs tracking-wider transition-all duration-300 font-bold shadow-[0_0_10px_rgba(0,191,255,0.05)]"
              >
                <Download className="w-4 h-4" />
                <span>RESUME_PDF</span>
              </a>
            </div>

          </div>

          {/* Contact Form (Right - 7 Cols) */}
          <div className="lg:col-span-7">
            <div className="bg-[#0F0F0F] rounded-lg border border-white/5 p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-neon-green"></div>
              
              <h3 className="text-lg font-bold font-mono text-white mb-6 text-left">
                Encrypt &amp; Transmit Payload Message
              </h3>

              <form onSubmit={handleFormSubmit} className="space-y-4 text-left">
                <div>
                  <label className="block font-mono text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">Sender Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#121212] border border-white/10 focus:border-neon-green rounded px-4 py-3 text-sm text-white font-mono outline-none transition-all focus:shadow-[0_0_12px_rgba(0,255,136,0.1)]"
                    placeholder="Enter name..."
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">Secure Mail Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#121212] border border-white/10 focus:border-neon-green rounded px-4 py-3 text-sm text-white font-mono outline-none transition-all focus:shadow-[0_0_12px_rgba(0,255,136,0.1)]"
                    placeholder="Enter email..."
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">Payload Data (Message)</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#121212] border border-white/10 focus:border-neon-green rounded px-4 py-3 text-sm text-white font-mono outline-none transition-all focus:shadow-[0_0_12px_rgba(0,255,136,0.1)] resize-none"
                    placeholder="Enter message details..."
                  />
                </div>

                {/* Submitting Logs View */}
                <AnimatePresence>
                  {(isSubmitting || success) && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-black border border-white/10 rounded p-4 font-mono text-[10px] sm:text-xs leading-relaxed max-h-[140px] overflow-y-auto space-y-1"
                    >
                      {submitLogs.map((log, idx) => (
                        <div
                          key={idx}
                          className={
                            log.includes("[SUCCESS]")
                              ? "text-neon-green"
                              : log.includes("[INFO]")
                              ? "text-neon-blue"
                              : "text-white"
                          }
                        >
                          {log}
                        </div>
                      ))}
                      {isSubmitting && <span className="terminal-cursor text-white"></span>}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center space-x-2 bg-neon-green text-black font-bold font-mono text-sm px-6 py-3.5 rounded hover:bg-[#00E577] transition-all duration-300 shadow-[0_0_15px_rgba(0,255,136,0.15)] hover:shadow-[0_0_20px_rgba(0,255,136,0.3)] disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>TRANSMIT_PAYLOAD</span>
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
