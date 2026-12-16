"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Globe, Code2 } from "lucide-react";
import {
  NextjsIcon,
  ReactIcon,
  TypeScriptIcon,
  PythonIcon,
  FlaskIcon,
  TailwindIcon
} from "@/components/brand-icons";

interface ProjectCardProps {
  id?: string;
  title: string;
  description: string;
  categoryBadge: string;
  technologies: string[];
  githubUrl?: string;
  websiteUrl?: string;
  image?: string;
}

// Icon resolver for technology pills
const getTechIcon = (tech: string) => {
  const t = tech.toLowerCase();
  if (t.includes("next")) return <NextjsIcon className="w-3.5 h-3.5 text-charcoal/70" />;
  if (t.includes("react")) return <ReactIcon className="w-3.5 h-3.5 text-charcoal/70" />;
  if (t.includes("typescript")) return <TypeScriptIcon className="w-3.5 h-3.5 text-charcoal/70" />;
  if (t.includes("python")) return <PythonIcon className="w-3.5 h-3.5 text-charcoal/70" />;
  if (t.includes("flask")) return <FlaskIcon className="w-3.5 h-3.5 text-charcoal/70" />;
  if (t.includes("tailwind")) return <TailwindIcon className="w-3.5 h-3.5 text-charcoal/70" />;
  return null;
};

function ProjectCard({
  id,
  title,
  description,
  categoryBadge,
  technologies = [],
  githubUrl,
  websiteUrl,
  image,
}: ProjectCardProps) {
  const [dailyBrewTab, setDailyBrewTab] = useState<"rag" | "cli">("rag");

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -4 }}
      className="group relative p-6 sm:p-8 bg-warm-white border border-muted-brown/15 rounded-3xl shadow-xs hover:shadow-md hover:border-muted-brown/25 transition-[box-shadow,border-color] duration-300 overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

        {/* Left Column: Project Information (~60% width) */}
        <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            {/* Category Badge & Title */}
            <div className="space-y-1.5">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-subtle-gold/10 text-subtle-gold text-[10px] font-bold uppercase tracking-wider">
                {categoryBadge}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-charcoal leading-tight group-hover:text-muted-brown transition-colors">
                {title}
              </h3>
            </div>

            {/* Short Description */}
            <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed font-sans">
              {description}
            </p>

            {/* Tech Stack with Monochrome Logos */}
            <div className="flex flex-wrap gap-2 pt-1">
              {technologies.map((tech, idx) => {
                const icon = getTechIcon(tech);
                return (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 text-xs rounded-md bg-soft-cream/45 border border-muted-brown/5 text-charcoal/80 font-sans font-semibold transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-3xs"
                  >
                    {icon}
                    <span>{tech}</span>
                  </span>
                );
              })}
            </div>
          </div>

          {/* Action Buttons (Equal Visual Importance & Elevate slightly on hover) */}
          <div className="flex flex-wrap items-center gap-3 mt-1">
            {websiteUrl && (
              <a
                href={websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl border border-muted-brown/20 bg-warm-white text-charcoal hover:bg-soft-cream/35 hover:border-muted-brown/30 transition-[transform,background-color,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-3xs"
              >
                <Globe className="w-3.5 h-3.5" /> Live Demo
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl border border-muted-brown/20 bg-warm-white text-charcoal hover:bg-soft-cream/35 hover:border-muted-brown/30 transition-[transform,background-color,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-3xs"
              >
                <Code2 className="w-3.5 h-3.5" /> GitHub Repository
              </a>
            )}
          </div>
        </div>

        {/* Right Column: Premium Showcase (~40% width) */}
        <div className="lg:col-span-5 order-1 lg:order-2 p-3 lg:p-4 rounded-2xl bg-soft-cream/35 border border-muted-brown/10 flex flex-col items-center justify-center shadow-xs group-hover:border-muted-brown/20 transition-colors duration-300 w-full relative min-h-[220px] lg:min-h-0">

          {image ? (
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Desktop Browser Frame */}
              <div className="relative w-full aspect-[16/10] rounded-[14px] border border-charcoal/10 bg-warm-white shadow-sm overflow-hidden flex flex-col transition-shadow duration-500 group-hover:shadow-md">
                {/* Browser Header Bar */}
                <div className="h-6 bg-soft-cream/70 border-b border-charcoal/5 px-2 flex items-center gap-1.5 flex-shrink-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-charcoal/20" />
                  <div className="w-1.5 h-1.5 rounded-full bg-charcoal/20" />
                  <div className="w-1.5 h-1.5 rounded-full bg-charcoal/20" />
                  <div className="mx-auto w-24 h-2.5 rounded bg-charcoal/5" />
                </div>
                {/* Viewport content */}
                <div className="relative flex-1 w-full bg-soft-cream/25 p-2 overflow-hidden">
                  <div className="relative w-full h-full">
                    <Image
                      src={image}
                      alt={title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-contain object-center opacity-95 transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : id === "daily-brew" ? (
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Terminal / Architecture Preview Frame */}
              <div className="relative w-full aspect-[16/10] rounded-[14px] border border-charcoal/10 bg-warm-white shadow-sm overflow-hidden flex flex-col transition-shadow duration-500 group-hover:shadow-md">
                {/* Terminal Header Bar */}
                <div className="h-6 bg-soft-cream/70 border-b border-charcoal/5 px-2.5 flex items-center justify-between flex-shrink-0">
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-charcoal/20" />
                    <div className="w-1.5 h-1.5 rounded-full bg-charcoal/20" />
                    <div className="w-1.5 h-1.5 rounded-full bg-charcoal/20" />
                  </div>
                  <span className="text-[9px] font-mono text-charcoal/50 tracking-wider truncate">
                    {dailyBrewTab === "rag" ? "daily-brew-cli — python3" : "order-support-cli — python3"}
                  </span>
                  <div className="w-6 flex-shrink-0" />
                </div>

                {/* Viewport content */}
                <div className="relative flex-1 min-h-0 w-full bg-soft-cream/25 p-2.5 sm:p-3 flex flex-col justify-between gap-1.5 sm:gap-2 overflow-hidden">
                  {/* Two-Tab Toggle */}
                  <div className="flex items-center gap-1 p-0.5 rounded-lg bg-soft-cream/70 border border-muted-brown/10 self-center flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => setDailyBrewTab("rag")}
                      className={`px-2 py-0.5 rounded-md text-[8.5px] sm:text-[9px] font-sans font-semibold transition-all whitespace-nowrap cursor-pointer ${
                        dailyBrewTab === "rag"
                          ? "bg-warm-white text-charcoal border border-muted-brown/15 shadow-2xs"
                          : "text-charcoal/55 hover:text-charcoal border border-transparent"
                      }`}
                    >
                      1. Brew Buddy RAG
                    </button>
                    <button
                      type="button"
                      onClick={() => setDailyBrewTab("cli")}
                      className={`px-2 py-0.5 rounded-md text-[8.5px] sm:text-[9px] font-sans font-semibold transition-all whitespace-nowrap cursor-pointer ${
                        dailyBrewTab === "cli"
                          ? "bg-warm-white text-charcoal border border-muted-brown/15 shadow-2xs"
                          : "text-charcoal/55 hover:text-charcoal border border-transparent"
                      }`}
                    >
                      2. Order-Support CLI
                    </button>
                  </div>

                  {dailyBrewTab === "rag" ? (
                    <>
                      {/* Pipeline Architecture Strip */}
                      <div className="flex flex-wrap items-center justify-center gap-1 text-[8px] sm:text-[9px] font-sans font-semibold text-charcoal/80 flex-shrink-0">
                        <span className="px-1.5 py-0.5 rounded bg-warm-white border border-muted-brown/15">
                          Query
                        </span>
                        <span className="text-subtle-gold font-bold">→</span>
                        <span className="px-1.5 py-0.5 rounded bg-warm-white border border-muted-brown/15">
                          IDF Retrieval
                        </span>
                        <span className="text-subtle-gold font-bold">→</span>
                        <span className="px-1.5 py-0.5 rounded bg-warm-white border border-muted-brown/15">
                          Response Cache
                        </span>
                        <span className="text-subtle-gold font-bold">→</span>
                        <span className="px-1.5 py-0.5 rounded bg-subtle-gold/10 border border-subtle-gold/25 text-charcoal">
                          Gemini API
                        </span>
                      </div>

                      {/* Sample CLI Prompt / Response */}
                      <div className="flex-1 min-h-0 rounded-lg bg-warm-white/90 border border-muted-brown/10 p-2 sm:p-2.5 font-mono text-[8.5px] sm:text-[9.5px] leading-snug text-charcoal/80 flex flex-col justify-center gap-0.5 sm:gap-1 shadow-2xs overflow-hidden">
                        <div className="text-charcoal/45 truncate">$ python main.py --interactive</div>
                        <div className="truncate">
                          <span className="text-subtle-gold font-bold">&gt;</span>{" "}
                          <span>&quot;Oat milk latte under $5?&quot;</span>
                        </div>
                        <div className="text-[8px] text-charcoal/50 truncate">
                          [cache:normalized · idf_top_k=3 · gemini-api]
                        </div>
                        <div className="text-charcoal font-semibold truncate">
                          ✓ Oat Milk Cortado ($4.50) — Ready to order
                        </div>
                      </div>
                    </>
                  ) : (
                    /* Order-Support CLI View */
                    <div className="flex-1 min-h-0 rounded-lg bg-warm-white/90 border border-muted-brown/10 p-2 sm:p-2.5 font-mono text-[7.5px] sm:text-[8.5px] leading-tight text-charcoal/80 flex flex-col justify-between shadow-2xs overflow-hidden">
                      <div className="space-y-0.5">
                        <div className="text-subtle-gold font-bold">
                          === Daily Brew Order Support CLI ===
                        </div>
                        <div className="text-charcoal/75">
                          1. Search orders (order_id / customer_phone / awb)
                        </div>
                        <div className="text-charcoal/75">
                          2. View open tickets &amp; send reply
                        </div>
                        <div className="text-charcoal/75">
                          3. View flag reports
                        </div>
                        <div className="text-charcoal/75">
                          4. Exit
                        </div>
                      </div>
                      <div className="border-t border-muted-brown/10 pt-1 space-y-0.5">
                        <div>
                          <span className="text-subtle-gold font-bold">&gt;</span>{" "}
                          <span>Choose [1-4]: 1</span>
                        </div>
                        <div className="text-charcoal font-semibold truncate">
                          ✓ order_id=DB-1042 · awb=AWB88412 · Dispatched
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 text-charcoal/30 py-8 aspect-[16/10] w-full bg-soft-cream/15 rounded-xl border border-dashed border-muted-brown/10">
              <span className="text-[10px] uppercase tracking-widest font-semibold font-sans">Screenshot Placeholder</span>
            </div>
          )}

        </div>
      </div>
    </motion.div>
  );
}

import React, { memo } from "react";
export default memo(ProjectCard);
