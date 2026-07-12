"use client";

import { motion } from "framer-motion";

function Certifications() {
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
