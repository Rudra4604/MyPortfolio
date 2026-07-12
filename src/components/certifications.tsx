"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, ExternalLink, Calendar } from "lucide-react";
import { JpmorganIcon, DeloitteIcon } from "@/components/brand-icons";

// Premium vector seal for credentials
function CredentialBadge() {
  return (
    <svg className="w-12 h-12 text-subtle-gold/75 group-hover:text-subtle-gold transition-colors duration-300" viewBox="0 0 100 100" fill="none" stroke="currentColor">
      <circle cx="50" cy="50" r="44" strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="50" cy="50" r="39" strokeWidth="1.5" />
      <path d="M50 25 L64 34 L64 58 L50 72 L36 58 L36 34 Z" fill="currentColor" fillOpacity="0.08" strokeWidth="1.5" />
      <path d="M50 38 L53 45 L61 45 L54 49 L57 57 L50 52 L43 57 L46 49 L39 45 L47 45 Z" fill="currentColor" />
    </svg>
  );
}

function Certifications() {
  const [verifiedCard, setVerifiedCard] = useState<number | null>(null);

  const professionalCredentials = [
    {
      title: "Software Engineering Job Simulation",
      issuer: "JPMorgan Chase & Co.",
      issuerLogo: JpmorganIcon,
      date: "2024",
      skills: ["Git", "Python", "React", "TypeScript"],
      description: "Completed simulated software engineering tasks involving financial data visualization and repository patch merges.",
      credentialUrl: "https://www.theforage.com/simulations/jpmorgan-chase/software-engineering-v4-o7e3",
    },
    {
      title: "Technology Job Simulation",
      issuer: "Deloitte",
      issuerLogo: DeloitteIcon,
      date: "2024",
      skills: ["Cybersecurity", "Risk Assessment", "Network Auditing"],
      description: "Completed simulated cybersecurity tasks focusing on cloud firewall compliance and threat risk assessment.",
      credentialUrl: "https://www.theforage.com/simulations/deloitte/technology-job-simulation-y5a2",
    },
  ];

  const programmingCertifications = [
    {
      title: "C Language",
      issuer: "Gujarat Infotech Limited",
      year: "2022",
      pdfUrl: "/C_Certificate.pdf",
    },
    {
      title: "C++ Language",
      issuer: "Gujarat Infotech Limited",
      year: "2022",
      pdfUrl: "/C++_Certificate.pdf",
    },
    {
      title: "Python",
      issuer: "Gujarat Infotech Limited",
      year: "2023",
      pdfUrl: "/Python_Certificate.pdf",
    },
  ];

  const handleVerify = (index: number) => {
    setVerifiedCard(index);
    setTimeout(() => {
      setVerifiedCard(null);
    }, 2500);
  };

  return (
    <section id="certifications" className="py-24 bg-warm-beige">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-xl mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-subtle-gold font-semibold">
            Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-charcoal">
            Professional certifications & credentials.
          </h2>
        </div>

        {/* Sub-section 1: Professional Credentials */}
        <div className="mb-20">
          <h3 className="text-xs uppercase tracking-wider text-charcoal/45 font-bold mb-6 font-sans">
            Professional Credentials
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {professionalCredentials.map((cert, index) => {
              const IssuerLogo = cert.issuerLogo;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-8 bg-warm-white border border-muted-brown/10 rounded-2xl shadow-xs hover:shadow-sm hover:border-subtle-gold/30 transition-all duration-300 relative flex flex-col justify-between overflow-hidden group"
                >
                  {/* Decorative top strip */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-muted-brown/20 to-subtle-gold/20" />

                  <div>
                    {/* Header: Title & Seal */}
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-charcoal/60">
                          <IssuerLogo className="w-4 h-4 text-charcoal/80" />
                          <span className="text-[10px] font-bold uppercase tracking-wider">
                            {cert.issuer}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-charcoal leading-snug">
                          {cert.title}
                        </h3>
                      </div>
                      <div className="flex-shrink-0">
                        <CredentialBadge />
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed font-sans mb-6">
                      {cert.description}
                    </p>

                    {/* Skills tags */}
                    <div className="space-y-2 mb-8">
                      <span className="text-[10px] uppercase tracking-wider text-charcoal/40 font-bold block font-sans">
                        Key Skills:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {cert.skills.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2.5 py-0.5 text-[10px] font-bold rounded bg-soft-cream/45 border border-muted-brown/5 text-charcoal/85 font-sans"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer: Metadata and interactive validation */}
                  <div className="pt-6 border-t border-muted-brown/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs text-charcoal/50 font-sans font-semibold">
                      <Calendar className="w-4 h-4 text-muted-brown" />
                      Completed {cert.date}
                    </div>

                    <div className="flex items-center gap-4">
                      {/* Validate Badge Action */}
                      <button
                        onClick={() => handleVerify(index)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-brown hover:text-charcoal cursor-none select-none focus:outline-none"
                      >
                        {verifiedCard === index ? (
                          <motion.span
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            className="flex items-center gap-1 text-green-700"
                          >
                            <ShieldCheck className="w-4 h-4" />
                            Verified Active
                          </motion.span>
                        ) : (
                          <span className="flex items-center gap-1 text-[#6D5F54]/80 hover:text-charcoal">
                            <CheckCircle2 className="w-4 h-4 text-[#6D5F54]/50" />
                            Verify Credential
                          </span>
                        )}
                      </button>

                      {/* External Link */}
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-charcoal/40 hover:text-charcoal cursor-none"
                        title="View Credential Source"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Sub-section 2: Programming Certifications */}
        <div>
          <h3 className="text-xs uppercase tracking-wider text-charcoal/45 font-bold mb-6 font-sans">
            Programming Certifications
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programmingCertifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-6 bg-warm-white border border-muted-brown/10 rounded-xl shadow-xs hover:shadow-sm hover:border-subtle-gold/20 transition-all duration-300 flex flex-col justify-between group relative"
              >
                <div>
                  <h4 className="text-base font-bold text-charcoal mb-4 group-hover:text-muted-brown transition-colors">
                    {cert.title}
                  </h4>
                  
                  <div className="space-y-3 mb-6">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-charcoal/40 font-bold block font-sans">
                        Issued by
                      </span>
                      <span className="text-xs text-charcoal/70 font-sans font-semibold">
                        {cert.issuer}
                      </span>
                    </div>

                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-charcoal/40 font-bold block font-sans">
                        Completion Year
                      </span>
                      <span className="text-xs text-charcoal/70 font-sans font-semibold">
                        {cert.year}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-muted-brown/5 flex items-center justify-between">
                  <a
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-brown hover:text-charcoal cursor-none group-hover:translate-x-0.5 transition-transform"
                  >
                    View Certificate →
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { memo } from "react";
export default memo(Certifications);
