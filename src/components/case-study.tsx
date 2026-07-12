"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { X, CheckCircle, AlertTriangle, Cpu, BookOpen, ShieldAlert, Globe, Star, CheckSquare, Milestone } from "lucide-react";


interface CaseStudyProps {
  project: "secureu" | "aurabeauty" | null;
  onClose: () => void;
}

export default function CaseStudy({ project, onClose }: CaseStudyProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const isSecureU = project === "secureu";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-end bg-charcoal/30 backdrop-blur-xs p-4 sm:p-6"
    >
      {/* Backdrop closer */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Main Panel */}
      <motion.div
        id="case-study-panel"
        initial={{ x: "100%", opacity: 0.9 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: "100%", opacity: 0.9 }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="relative w-full max-w-4xl h-full bg-warm-white border-l border-muted-brown/10 shadow-2xl rounded-2xl sm:rounded-r-none flex flex-col z-10 overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-muted-brown/10 bg-soft-cream/35">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#6D5F54]/10 text-xs font-semibold uppercase tracking-wider text-muted-brown mb-2">
              {isSecureU ? "Cybersecurity & AI Audit" : "AI Recommendation Marketplace"}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-charcoal">
              {isSecureU ? "SecureU — Threat Scanner & Assistant" : "AuraBeauty AI — Salon Marketplace"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full border border-muted-brown/10 hover:bg-soft-cream/60 text-charcoal/60 hover:text-charcoal transition-colors cursor-none focus:outline-none"
            aria-label="Close Case Study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-12 scrollbar-thin">
          
          {/* 1. Large Hero Widescreen Showcase */}
          <div className="relative w-full aspect-[21/9] rounded-2xl border border-muted-brown/10 overflow-hidden bg-soft-cream/30 shadow-xs flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/10 to-transparent z-10" />
            <Image
              src={isSecureU ? "/projects/secureu.webp" : "/projects/aurabeautyai.webp"}
              alt="Hero Preview"
              fill
              className="object-cover object-center scale-102"
              priority
            />
          </div>

          {/* 2. Problem → Solution Flow Cards */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-charcoal uppercase tracking-wider flex items-center gap-2 border-b border-muted-brown/5 pb-2">
              <ShieldAlert className="w-4 h-4 text-subtle-gold" /> Problem → Solution Flow
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              {/* Problem Card */}
              <div className="p-5 rounded-2xl border border-red-500/15 bg-red-500/3 flex flex-col justify-between space-y-3">
                <div className="flex items-center gap-2 text-red-800">
                  <AlertTriangle className="w-4.5 h-4.5" />
                  <span className="text-xs font-bold uppercase tracking-wider">The Problem</span>
                </div>
                <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed font-sans">
                  {isSecureU 
                    ? "Developers and managers lack lightweight, installation-free utilities to audit server compliance (SSL validation, headers analysis, script checks) and intent classifier models without complicated SaaS systems."
                    : "Salon client booking in the Ahmedabad region lacks hygiene certification logs, and coordinating bridal packages requires manual scheduling spreadsheets due to multi-appointment date-math offsets."
                  }
                </p>
              </div>

              {/* Solution Card */}
              <div className="p-5 rounded-2xl border border-subtle-gold/30 bg-subtle-gold/5 flex flex-col justify-between space-y-3">
                <div className="flex items-center gap-2 text-subtle-gold">
                  <CheckCircle className="w-4.5 h-4.5" />
                  <span className="text-xs font-bold uppercase tracking-wider">The Solution</span>
                </div>
                <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed font-sans">
                  {isSecureU
                    ? "An automated threat dashboard that triggers compliance scripts, scores URLs using a custom Logistic Regression model, and processes remediation advice dynamically using a context-rich Groq LLaMA assistant."
                    : "A custom marketplace structured around a hygiene trust metric (Aura Score), an AI skin/hair diagnostic chat assistant, and an automated bridal service appointment calendar."
                  }
                </p>
              </div>
            </div>
          </div>

          {/* 3. System Architecture Diagram */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-charcoal uppercase tracking-wider flex items-center gap-2 border-b border-muted-brown/5 pb-2">
              <Cpu className="w-4 h-4 text-subtle-gold" /> System Architecture Topology
            </h3>
            <div className="p-6 bg-soft-cream/35 border border-muted-brown/10 rounded-2xl flex justify-center items-center shadow-xs">
              {isSecureU ? (
                // Full High-Fidelity SVG Diagram for SecureU
                <svg className="w-full h-auto max-h-[220px]" viewBox="0 0 700 220" fill="none">
                  <rect x="20" y="85" width="110" height="50" rx="8" fill="#FFFFFF" stroke="#6D5F54" strokeWidth="1.5" />
                  <text x="75" y="115" textAnchor="middle" fontSize="10" fontWeight="bold" fontFamily="sans-serif" fill="#2A2A2A">Client Browser</text>

                  <rect x="190" y="85" width="120" height="50" rx="8" fill="#FFFFFF" stroke="#6D5F54" strokeWidth="1.5" />
                  <text x="250" y="115" textAnchor="middle" fontSize="10" fontWeight="bold" fontFamily="sans-serif" fill="#2A2A2A">Flask Backend</text>

                  <rect x="380" y="20" width="140" height="40" rx="6" fill="#FFFFFF" stroke="#C5A880" strokeWidth="1.2" />
                  <text x="450" y="44" textAnchor="middle" fontSize="9" fontWeight="bold" fontFamily="sans-serif" fill="#2A2A2A">SSL Socket Auditing</text>

                  <rect x="380" y="90" width="140" height="40" rx="6" fill="#FFFFFF" stroke="#C5A880" strokeWidth="1.2" />
                  <text x="450" y="114" textAnchor="middle" fontSize="9" fontWeight="bold" fontFamily="sans-serif" fill="#2A2A2A">scikit-learn Classifier</text>

                  <rect x="380" y="160" width="140" height="40" rx="6" fill="#FFFFFF" stroke="#C5A880" strokeWidth="1.2" />
                  <text x="450" y="184" textAnchor="middle" fontSize="9" fontWeight="bold" fontFamily="sans-serif" fill="#2A2A2A">Groq LLaMA 3.3 AI</text>

                  <rect x="570" y="85" width="110" height="50" rx="8" fill="#2A2A2A" stroke="#2A2A2A" strokeWidth="1.5" />
                  <text x="625" y="115" textAnchor="middle" fontSize="10" fontWeight="bold" fontFamily="sans-serif" fill="#FFFFFF">Security Report</text>

                  <path d="M 130 110 L 180 110" stroke="#6D5F54" strokeWidth="1.5" markerEnd="url(#arrow)" strokeDasharray="3 3" />
                  <path d="M 310 110 L 350 110 L 350 40 L 370 40" stroke="#6D5F54" strokeWidth="1" />
                  <path d="M 310 110 L 370 110" stroke="#6D5F54" strokeWidth="1" />
                  <path d="M 310 110 L 350 110 L 350 180 L 370 180" stroke="#6D5F54" strokeWidth="1" />

                  <path d="M 520 40 L 550 40 L 550 110 L 560 110" stroke="#C5A880" strokeWidth="1" />
                  <path d="M 520 110 L 560 110" stroke="#C5A880" strokeWidth="1" />
                  <path d="M 520 180 L 550 180 L 550 110 L 560 110" stroke="#C5A880" strokeWidth="1" />

                  <defs>
                    <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 2 L 8 5 L 0 8 z" fill="#6D5F54" />
                    </marker>
                  </defs>
                </svg>
              ) : (
                // Full High-Fidelity SVG Diagram for AuraBeauty
                <svg className="w-full h-auto max-h-[220px]" viewBox="0 0 700 220" fill="none">
                  <rect x="20" y="85" width="110" height="50" rx="8" fill="#FFFFFF" stroke="#6D5F54" strokeWidth="1.5" />
                  <text x="75" y="115" textAnchor="middle" fontSize="10" fontWeight="bold" fontFamily="sans-serif" fill="#2A2A2A">Client App Router</text>

                  <rect x="190" y="85" width="120" height="50" rx="8" fill="#FFFFFF" stroke="#6D5F54" strokeWidth="1.5" />
                  <text x="250" y="115" textAnchor="middle" fontSize="10" fontWeight="bold" fontFamily="sans-serif" fill="#2A2A2A">Next.js API Handler</text>

                  <rect x="380" y="20" width="140" height="40" rx="6" fill="#FFFFFF" stroke="#C5A880" strokeWidth="1.2" />
                  <text x="450" y="44" textAnchor="middle" fontSize="9" fontWeight="bold" fontFamily="sans-serif" fill="#2A2A2A">Aura Hygiene Ranker</text>

                  <rect x="380" y="90" width="140" height="40" rx="6" fill="#FFFFFF" stroke="#C5A880" strokeWidth="1.2" />
                  <text x="450" y="114" textAnchor="middle" fontSize="9" fontWeight="bold" fontFamily="sans-serif" fill="#2A2A2A">AI Diagnostic Chats</text>

                  <rect x="380" y="160" width="140" height="40" rx="6" fill="#FFFFFF" stroke="#C5A880" strokeWidth="1.2" />
                  <text x="450" y="184" textAnchor="middle" fontSize="9" fontWeight="bold" fontFamily="sans-serif" fill="#2A2A2A">Date Math Calendar</text>

                  <rect x="570" y="85" width="110" height="50" rx="8" fill="#2A2A2A" stroke="#2A2A2A" strokeWidth="1.5" />
                  <text x="625" y="115" textAnchor="middle" fontSize="10" fontWeight="bold" fontFamily="sans-serif" fill="#FFFFFF">PostgreSQL DB</text>

                  <path d="M 130 110 L 180 110" stroke="#6D5F54" strokeWidth="1.5" markerEnd="url(#arrow)" strokeDasharray="3 3" />
                  <path d="M 310 110 L 350 110 L 350 40 L 370 40" stroke="#6D5F54" strokeWidth="1" />
                  <path d="M 310 110 L 370 110" stroke="#6D5F54" strokeWidth="1" />
                  <path d="M 310 110 L 350 110 L 350 180 L 370 180" stroke="#6D5F54" strokeWidth="1" />

                  <path d="M 520 40 L 550 40 L 550 110 L 560 110" stroke="#C5A880" strokeWidth="1" />
                  <path d="M 520 110 L 560 110" stroke="#C5A880" strokeWidth="1" />
                  <path d="M 520 180 L 550 180 L 550 110 L 560 110" stroke="#C5A880" strokeWidth="1" />

                  <defs>
                    <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 2 L 8 5 L 0 8 z" fill="#6D5F54" />
                    </marker>
                  </defs>
                </svg>
              )}
            </div>
          </div>

          {/* 4. Development Timeline Stepper */}
          <div className="space-y-6">
            <h3 className="text-base font-bold text-charcoal uppercase tracking-wider flex items-center gap-2 border-b border-muted-brown/5 pb-2">
              <Milestone className="w-4 h-4 text-subtle-gold" /> Development Timeline
            </h3>
            <div className="relative pl-6 space-y-8">
              {/* Vertical line indicator */}
              <div className="absolute left-[9px] top-1.5 bottom-1.5 w-[1px] bg-muted-brown/15" />

              {isSecureU ? (
                <>
                  <div className="relative pl-6 space-y-1">
                    <div className="absolute left-[-22px] top-1 w-3 h-3 rounded-full border border-subtle-gold bg-warm-white" />
                    <span className="text-[10px] text-subtle-gold font-bold uppercase tracking-wider">Phase 1: Research</span>
                    <h4 className="text-xs sm:text-sm font-bold text-charcoal">Python Sockets Auditing Script</h4>
                    <p className="text-xs text-charcoal/70 leading-relaxed font-sans">Created static local compliance test scripts that parsed server SSL parameters and header returns in command terminals.</p>
                  </div>
                  <div className="relative pl-6 space-y-1">
                    <div className="absolute left-[-22px] top-1 w-3 h-3 rounded-full border border-subtle-gold bg-warm-white" />
                    <span className="text-[10px] text-subtle-gold font-bold uppercase tracking-wider">Phase 2: Backend</span>
                    <h4 className="text-xs sm:text-sm font-bold text-charcoal">Flask REST Server Architecture</h4>
                    <p className="text-xs text-charcoal/70 leading-relaxed font-sans">Migrated auditing scripts to an asynchronous Flask server using non-blocking requests to avoid network loop lag.</p>
                  </div>
                  <div className="relative pl-6 space-y-1">
                    <div className="absolute left-[-22px] top-1 w-3 h-3 rounded-full border border-subtle-gold bg-warm-white" />
                    <span className="text-[10px] text-subtle-gold font-bold uppercase tracking-wider">Phase 3: Machine Learning</span>
                    <h4 className="text-xs sm:text-sm font-bold text-charcoal">scikit-learn Classifier Integration</h4>
                    <p className="text-xs text-charcoal/70 leading-relaxed font-sans">Trained a Logistic Regression model to assess link malicious intent vectors, deploying vector scripts inside Flask thread queues.</p>
                  </div>
                  <div className="relative pl-6 space-y-1">
                    <div className="absolute left-[-22px] top-1.5 w-3 h-3 rounded-full bg-subtle-gold border border-subtle-gold" />
                    <span className="text-[10px] text-subtle-gold font-bold uppercase tracking-wider">Phase 4: Interface</span>
                    <h4 className="text-xs sm:text-sm font-bold text-charcoal">Groq AI Remediation & UI Polish</h4>
                    <p className="text-xs text-charcoal/70 leading-relaxed font-sans">Wrote prompt controllers parsing check logs to Groq LLaMA models, displaying real-time fix lists on a sleek client dashboard.</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="relative pl-6 space-y-1">
                    <div className="absolute left-[-22px] top-1 w-3 h-3 rounded-full border border-subtle-gold bg-warm-white" />
                    <span className="text-[10px] text-subtle-gold font-bold uppercase tracking-wider">Phase 1: Research</span>
                    <h4 className="text-xs sm:text-sm font-bold text-charcoal">Market Research & Trust Audit</h4>
                    <p className="text-xs text-charcoal/70 leading-relaxed font-sans">Audited existing salon platform challenges, defining quantitative hygiene metrics and scheduling calendar constraints.</p>
                  </div>
                  <div className="relative pl-6 space-y-1">
                    <div className="absolute left-[-22px] top-1 w-3 h-3 rounded-full border border-subtle-gold bg-warm-white" />
                    <span className="text-[10px] text-subtle-gold font-bold uppercase tracking-wider">Phase 2: Interface</span>
                    <h4 className="text-xs sm:text-sm font-bold text-charcoal">Tailwind CSS & React Booking Screen</h4>
                    <p className="text-xs text-charcoal/70 leading-relaxed font-sans">Designed custom booking modules, scheduling calendars, and AI chat shells with premium minimalist layouts.</p>
                  </div>
                  <div className="relative pl-6 space-y-1">
                    <div className="absolute left-[-22px] top-1 w-3 h-3 rounded-full border border-subtle-gold bg-warm-white" />
                    <span className="text-[10px] text-subtle-gold font-bold uppercase tracking-wider">Phase 3: Database</span>
                    <h4 className="text-xs sm:text-sm font-bold text-charcoal">App Router API & PostgreSQL Schema</h4>
                    <p className="text-xs text-charcoal/70 leading-relaxed font-sans">Established Next.js API Routes connecting client date selections to PostgreSQL, normalizing reservation logs to UTC.</p>
                  </div>
                  <div className="relative pl-6 space-y-1">
                    <div className="absolute left-[-22px] top-1.5 w-3 h-3 rounded-full bg-subtle-gold border border-subtle-gold" />
                    <span className="text-[10px] text-subtle-gold font-bold uppercase tracking-wider">Phase 4: Diagnostics</span>
                    <h4 className="text-xs sm:text-sm font-bold text-charcoal">AI Chat Advisor Custom Prompts</h4>
                    <p className="text-xs text-charcoal/70 leading-relaxed font-sans">Constructed skin/hair diagnostic parameters using system prompts, integrating recommendation cards into the search result flows.</p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* 5. Challenges & Lessons Learned Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Challenge Card */}
            <div className="p-6 bg-warm-white border border-muted-brown/10 rounded-2xl shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-charcoal">
                <AlertTriangle className="w-4.5 h-4.5 text-subtle-gold" />
                <h4 className="text-sm font-bold uppercase tracking-wider">Key Challenge</h4>
              </div>
              <div className="space-y-2">
                <h5 className="text-xs sm:text-sm font-bold text-charcoal">
                  {isSecureU ? "Socket Connection Latency Blocks Scanner Thread" : "Timezone Date Math Offsets Cause Booking Overlaps"}
                </h5>
                <p className="text-xs text-charcoal/70 leading-relaxed font-sans">
                  {isSecureU 
                    ? "Deep TCP sockets inspection on slow remote servers delayed server responses, occasionally timing out the client. We solved this by using non-blocking connection flags and limiting DNS timeouts to 3 seconds."
                    : "Converting date selectors on client viewports caused 1-day reservation shifts for users depending on geographical zones. We fixed this by normalizing all calendar states to UTC before saving to PostgreSQL."
                  }
                </p>
              </div>
            </div>

            {/* Lessons Learned Card */}
            <div className="p-6 bg-warm-white border border-muted-brown/10 rounded-2xl shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-charcoal">
                <BookOpen className="w-4.5 h-4.5 text-subtle-gold" />
                <h4 className="text-sm font-bold uppercase tracking-wider">Lessons Learned</h4>
              </div>
              <div className="space-y-2">
                <h5 className="text-xs sm:text-sm font-bold text-charcoal">
                  {isSecureU ? "Heuristics and Classifier Models Balance Verification" : "Flexible State Validation Mitigates Booking Errors"}
                </h5>
                <p className="text-xs text-charcoal/70 leading-relaxed font-sans">
                  {isSecureU 
                    ? "Combining heuristic rules checks with predictive models provides much higher accuracy. While rules catch specific header flags, the Logistic Regression classifier successfully tags unknown malicious string formats."
                    : "Client-side date math remains highly error-prone. Validating calendar durations and timezone normalizations inside TypeScript compile gates catches boundary issues early in build scopes."
                  }
                </p>
              </div>
            </div>
          </div>

          {/* 6. Future Roadmap Grid Checklist */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-charcoal uppercase tracking-wider flex items-center gap-2 border-b border-muted-brown/5 pb-2">
              <CheckSquare className="w-4 h-4 text-subtle-gold" /> Future Product Roadmap
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-sans text-xs">
              {isSecureU ? (
                <>
                  <div className="p-3 bg-soft-cream/35 border border-muted-brown/5 rounded-xl flex items-center gap-2.5">
                    <span className="text-green-700 font-bold">✓</span>
                    <span className="text-charcoal/80">SSL validation socket scripts</span>
                  </div>
                  <div className="p-3 bg-soft-cream/35 border border-muted-brown/5 rounded-xl flex items-center gap-2.5">
                    <span className="text-green-700 font-bold">✓</span>
                    <span className="text-charcoal/80">scikit-learn malicious link classing</span>
                  </div>
                  <div className="p-3 bg-soft-cream/35 border border-muted-brown/5 rounded-xl flex items-center gap-2.5">
                    <span className="text-subtle-gold font-bold">○</span>
                    <span className="text-charcoal/80">Docker containerized scanner nodes</span>
                  </div>
                  <div className="p-3 bg-soft-cream/35 border border-muted-brown/5 rounded-xl flex items-center gap-2.5">
                    <span className="text-subtle-gold font-bold">○</span>
                    <span className="text-charcoal/80">Automated GitHub Actions compliance check</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-3 bg-soft-cream/35 border border-muted-brown/5 rounded-xl flex items-center gap-2.5">
                    <span className="text-green-700 font-bold">✓</span>
                    <span className="text-charcoal/80">Aura Score trust metric calculation</span>
                  </div>
                  <div className="p-3 bg-soft-cream/35 border border-muted-brown/5 rounded-xl flex items-center gap-2.5">
                    <span className="text-green-700 font-bold">✓</span>
                    <span className="text-charcoal/80">AI cosmetic diagnostic chat profiles</span>
                  </div>
                  <div className="p-3 bg-soft-cream/35 border border-muted-brown/5 rounded-xl flex items-center gap-2.5">
                    <span className="text-subtle-gold font-bold">○</span>
                    <span className="text-charcoal/80">Stripe deposits booking API check</span>
                  </div>
                  <div className="p-3 bg-soft-cream/35 border border-muted-brown/5 rounded-xl flex items-center gap-2.5">
                    <span className="text-subtle-gold font-bold">○</span>
                    <span className="text-charcoal/80">WhatsApp auto-reminders integration</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* 7. Image Gallery Mockups */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-charcoal uppercase tracking-wider flex items-center gap-2 border-b border-muted-brown/5 pb-2">
              <Globe className="w-4 h-4 text-subtle-gold" /> Media Showcase
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-charcoal/40 uppercase tracking-widest block font-sans">
                  Desktop Auditor Dashboard
                </span>
                <div className="rounded-xl overflow-hidden border border-muted-brown/10 shadow-xs relative aspect-[16/10] bg-soft-cream/30">
                  <Image
                    src={isSecureU ? "/projects/secureu.webp" : "/projects/aurabeautyai.webp"}
                    alt="Desktop View"
                    fill
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-charcoal/40 uppercase tracking-widest block font-sans">
                  Simulated Mobile Application UI
                </span>
                <div className="rounded-xl overflow-hidden border border-muted-brown/10 shadow-xs relative aspect-[9/16] bg-soft-cream/30 max-w-[220px] mx-auto md:mx-0 flex items-center justify-center p-4">
                  {isSecureU ? (
                    <div className="w-full h-full bg-charcoal rounded-lg p-3 text-white font-mono text-[7px] flex flex-col justify-between">
                      <div>
                        <div className="border-b border-white/10 pb-1 flex justify-between">
                          <span>SECUREU AUDIT</span>
                          <span className="text-green-500">OK</span>
                        </div>
                        <div className="pt-2 text-white/70">
                          <p>&gt; node scanner.js --host=target.com</p>
                          <p className="text-yellow-500">SSL check: Grade A</p>
                          <p className="text-green-500">Headers: 100% compliant</p>
                          <p>&gt; load scikit-learn classifier...</p>
                          <p className="text-blue-400">Class: Benign (0.012% malicious)</p>
                        </div>
                      </div>
                      <div className="text-[6px] text-white/40">Build: Verified Active</div>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-warm-white rounded-lg p-3 text-charcoal font-sans text-[7px] flex flex-col justify-between border border-charcoal/10">
                      <div>
                        <div className="border-b border-charcoal/10 pb-1 flex justify-between font-bold text-charcoal/40">
                          <span>AURA BOOKING</span>
                          <span className="text-subtle-gold">★ 4.9</span>
                        </div>
                        <div className="pt-2 space-y-1.5">
                          <div className="p-1 rounded bg-soft-cream/45 border border-muted-brown/5">
                            <h6 className="font-bold">Aura Selection: Bella Salon</h6>
                            <p className="text-charcoal/60">Bridal treatment package (4 sessions)</p>
                          </div>
                          <div className="p-1 rounded bg-soft-cream/45 border border-muted-brown/5">
                            <h6 className="font-bold">Schedule Timeline:</h6>
                            <p className="text-charcoal/60">Starts: Oct 12 • Ends: Nov 02</p>
                          </div>
                        </div>
                      </div>
                      <div className="py-1 text-center bg-charcoal text-white rounded font-bold uppercase tracking-wider text-[6px]">
                        Save Selection
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 8. Repository Parameters Table */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-charcoal uppercase tracking-wider flex items-center gap-2 border-b border-muted-brown/5 pb-2">
              <Star className="w-4 h-4 text-subtle-gold" /> Repository Technical Parameters
            </h3>
            <div className="p-5 rounded-2xl border border-muted-brown/10 bg-soft-cream/20 font-sans grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1">
                <span className="font-bold uppercase tracking-wider text-charcoal/40 block text-[9px]">Repository</span>
                <a
                  href={isSecureU ? "https://github.com/Rudra4604/SecureU" : "https://github.com/Rudra4604/AuraBeautyAI"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-charcoal hover:text-subtle-gold block truncate cursor-none"
                >
                  {isSecureU ? "Rudra4604/SecureU" : "Rudra4604/AuraBeautyAI"}
                </a>
              </div>
              <div className="space-y-1">
                <span className="font-bold uppercase tracking-wider text-charcoal/40 block text-[9px]">Backend Tech</span>
                <p className="font-bold text-charcoal">{isSecureU ? "Python & Flask" : "Next.js & TS"}</p>
              </div>
              <div className="space-y-1">
                <span className="font-bold uppercase tracking-wider text-charcoal/40 block text-[9px]">Release State</span>
                <p className="font-bold text-green-700">✓ Production Ready</p>
              </div>
              <div className="space-y-1">
                <span className="font-bold uppercase tracking-wider text-charcoal/40 block text-[9px]">Audited Date</span>
                <p className="font-bold text-charcoal">June 2026</p>
              </div>
            </div>
          </div>

        </div>

        {/* Footer (Links) */}
        <div className="p-6 border-t border-muted-brown/10 flex items-center justify-between bg-soft-cream/35">
          <div className="flex gap-4">
            <a
              href={isSecureU ? "https://github.com/Rudra4604/SecureU" : "https://github.com/Rudra4604/AuraBeautyAI"}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-warm-beige bg-charcoal hover:bg-muted-brown rounded-full transition-colors cursor-none focus:outline-none"
            >
              View Code
            </a>
            {isSecureU && (
              <a
                href="https://secure-u.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-charcoal bg-warm-white border border-muted-brown/10 hover:bg-soft-cream rounded-full transition-colors cursor-none focus:outline-none"
              >
                Live Demo
              </a>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-xs font-semibold uppercase tracking-widest text-charcoal/60 hover:text-charcoal cursor-none focus:outline-none"
          >
            Close Case Study
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
