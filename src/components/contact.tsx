"use client";

import { useState } from "react";
import { Mail, MapPin, Check, FileText, ArrowUpRight, Monitor } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/brand-icons";
import { useMagnetic } from "@/hooks/use-magnetic";

// Resume visual outline representation
function ResumeThumbnail() {
  return (
    <div className="w-full aspect-[4/5] max-w-[100px] border border-muted-brown/15 bg-warm-white rounded-lg p-2.5 flex flex-col justify-between shadow-xs relative overflow-hidden group-hover:border-subtle-gold/45 transition-colors">
      <div className="space-y-1.5">
        {/* Mock Header */}
        <div className="flex items-center gap-1">
          <div className="w-2.5 h-2.5 rounded-full bg-subtle-gold" />
          <div className="w-10 h-1 bg-charcoal/30 rounded" />
        </div>
        <div className="w-full h-[1px] bg-muted-brown/10" />
        {/* Mock Content Blocks */}
        <div className="space-y-1">
          <div className="w-12 h-1 bg-charcoal/20 rounded" />
          <div className="w-14 h-1.5 bg-soft-cream rounded" />
          <div className="w-10 h-1 bg-charcoal/15 rounded" />
        </div>
        <div className="space-y-1 pt-1.5">
          <div className="w-10 h-1 bg-charcoal/20 rounded" />
          <div className="w-12 h-1.5 bg-soft-cream rounded" />
        </div>
      </div>
      <div className="flex justify-between items-center text-[7px] font-bold text-subtle-gold">
        <span>RUDRA P.</span>
        <span>PDF</span>
      </div>
    </div>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const emailButtonRef = useMagnetic<HTMLAnchorElement>(0.25);

  const emailAddress = "rudracprajapati@gmail.com";
  const mailtoUrl = `mailto:${emailAddress}?subject=Portfolio%20Inquiry`;

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 bg-warm-beige relative">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Main Card (Left Column - 7 spans) */}
          <div className="lg:col-span-7 p-8 sm:p-12 bg-warm-white border border-muted-brown/15 rounded-3xl shadow-xs flex flex-col justify-between items-center text-center space-y-10">
            
            {/* Top Area Info */}
            <div className="space-y-4 max-w-xl">
              <span className="text-xs uppercase tracking-widest text-subtle-gold font-semibold">
                Connect
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-charcoal">
                Let&apos;s Connect
              </h2>
              <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed font-sans pt-1">
                Interested in discussing software engineering, AI, backend development, or exciting project ideas? Feel free to reach out. I&apos;m always happy to connect with fellow developers, recruiters, and collaborators.
              </p>
            </div>

            {/* Email CTA buttons */}
            <div className="space-y-4.5 w-full max-w-md">
              <a
                ref={emailButtonRef}
                href={mailtoUrl}
                className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-bold uppercase tracking-wider text-warm-beige bg-charcoal hover:bg-muted-brown rounded-full transition-[transform,background-color,box-shadow] duration-300 shadow-sm select-none hover:-translate-y-0.5 hover:shadow-xs"
              >
                <Mail className="w-4 h-4" />
                <span>Send Email</span>
              </a>
              
              <button
                onClick={handleCopyEmail}
                className="w-full p-4 sm:p-5 bg-soft-cream/35 border border-muted-brown/10 hover:border-subtle-gold/40 hover:bg-soft-cream/70 rounded-2xl transition-colors duration-300 flex flex-col items-center justify-center space-y-1 group relative"
              >
                <span className="text-sm font-semibold text-charcoal flex items-center gap-2 font-sans">
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-green-700 animate-pulse" />
                      <span className="text-green-700">Email Address Copied!</span>
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4 text-subtle-gold" />
                      <span>rudracprajapati@gmail.com</span>
                    </>
                  )}
                </span>
                <span className="text-[10px] text-charcoal/45 font-sans font-medium">
                  {copied ? "Ready to paste" : "Click to copy email address"}
                </span>
              </button>
            </div>

          </div>

          {/* Side Dashboard Grid (Right Column - 5 spans) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            
            {/* Card 1: Resume Preview Card */}
            <a
              href="/resume/Rudra_Prajapati_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 bg-warm-white border border-muted-brown/10 rounded-2xl flex items-center justify-between gap-5 hover:border-subtle-gold/45 hover:shadow-xs transition-[border-color,box-shadow] duration-300 group"
            >
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-1.5 text-charcoal/70">
                  <FileText className="w-4 h-4 text-subtle-gold" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Credentials</span>
                </div>
                <h4 className="text-sm font-bold text-charcoal">Resume</h4>
                <p className="text-xs text-charcoal/60 font-sans leading-relaxed">
                  Download my latest resume.
                </p>
              </div>
              <div className="flex-shrink-0">
                <ResumeThumbnail />
              </div>
            </a>

            {/* Card 2: Current Focus Card */}
            <div className="p-5 bg-warm-white border border-muted-brown/10 rounded-2xl flex flex-col justify-between space-y-4 shadow-xs">
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-charcoal/70">
                  <Monitor className="w-4 h-4 text-subtle-gold" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Current Focus</span>
                </div>
                <ul className="space-y-2 text-xs text-charcoal/70 font-sans pl-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-subtle-gold flex-shrink-0 mt-1.5" />
                    <span>Building real-world software projects</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-subtle-gold flex-shrink-0 mt-1.5" />
                    <span>Strengthening Data Structures & Algorithms</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-subtle-gold flex-shrink-0 mt-1.5" />
                    <span>Exploring DevOps and AI technologies</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Card 3: Location & Availability Card */}
            <div className="p-5 bg-warm-white border border-muted-brown/10 rounded-2xl flex flex-col justify-between space-y-3.5 shadow-xs">
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-charcoal/70">
                  <MapPin className="w-4 h-4 text-subtle-gold" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Location & Availability</span>
                </div>
                <h4 className="text-xs font-bold text-charcoal leading-snug">Ahmedabad, Gujarat, India</h4>
              </div>
              <div className="space-y-1.5">
                <span className="text-[9px] text-charcoal/40 font-bold uppercase tracking-wider block font-sans">Available for:</span>
                <div className="flex flex-wrap gap-1.5">
                  {["Remote", "Hybrid", "On-site"].map((badge, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 text-[9px] font-bold rounded-md bg-soft-cream/60 border border-muted-brown/10 text-charcoal/75 font-sans"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Card 4: Social Connectors Grid */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href="https://www.linkedin.com/in/rudra-prajapati-874277254"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-warm-white border border-muted-brown/10 rounded-2xl flex items-center justify-between hover:border-subtle-gold/45 hover:bg-soft-cream/15 hover:-translate-y-0.5 hover:shadow-3xs transition-[transform,background-color,border-color,box-shadow] duration-300 group"
              >
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-soft-cream border border-muted-brown/5 text-subtle-gold">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-charcoal">LinkedIn</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-charcoal/30 group-hover:text-charcoal group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[transform,color]" />
              </a>

              <a
                href="https://github.com/Rudra4604"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-warm-white border border-muted-brown/10 rounded-2xl flex items-center justify-between hover:border-subtle-gold/45 hover:bg-soft-cream/15 hover:-translate-y-0.5 hover:shadow-3xs transition-[transform,background-color,border-color,box-shadow] duration-300 group"
              >
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-soft-cream border border-muted-brown/5 text-subtle-gold">
                    <Github className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-charcoal">GitHub</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-charcoal/30 group-hover:text-charcoal group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[transform,color]" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

import React, { memo } from "react";
export default memo(Contact);
