"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import CertificateModal from "@/components/certificate-modal";

interface Certificate {
  title: string;
  issuer: string;
  year: string;
  pdfUrl: string;
  imageUrl?: string;
  date?: string;
}

function Certifications() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  const programmingCertifications: Certificate[] = [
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
    {
      title: "How to create a Jira SCRUM project",
      issuer: "Coursera",
      year: "2026",
      pdfUrl: "/certificates/jira-scrum-project-certificate.pdf",
      date: "July 16, 2026",
    },
  ];

  const handleCardClick = (cert: Certificate) => {
    setSelectedCert(cert);
  };

  const handleKeyDown = (e: React.KeyboardEvent, cert: Certificate) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelectedCert(cert);
    }
  };

  return (
    <section id="certifications" className="py-24 bg-warm-beige relative">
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

        {/* Programming Certifications */}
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
                onClick={() => handleCardClick(cert)}
                onKeyDown={(e) => handleKeyDown(e, cert)}
                tabIndex={0}
                role="button"
                aria-label={`View certificate for ${cert.title}`}
                className="p-6 bg-warm-white border border-muted-brown/10 rounded-xl shadow-xs hover:shadow-sm hover:border-subtle-gold/20 transition-[box-shadow,border-color] duration-300 flex flex-col justify-between group relative cursor-pointer focus-visible:outline-2 focus-visible:outline-subtle-gold"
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
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-brown group-hover:translate-x-0.5 transition-transform">
                    View Certificate →
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Premium Certificate Modal */}
      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}

import React, { memo } from "react";
export default memo(Certifications);

