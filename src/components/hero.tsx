"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMagnetic } from "@/hooks/use-magnetic";
import { ArrowDown, FileText, Database } from "lucide-react";
import WireframeGlobe from "@/components/wireframe-globe";
import {
  PythonIcon,
  JavaIcon,
  CppIcon,
  FlutterIcon,
} from "@/components/brand-icons";

const propositions = [
  "Building intelligent AI tools and reliable web applications.",
  "Engineering practical software with clean architecture and applied AI.",
  "Creating production-ready web applications powered by AI.",
  "Turning real-world problems into fast, user-focused software.",
  "Designing developer-friendly AI systems that work in production.",
];

function Hero() {
  const [currentPropIndex, setCurrentPropIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const viewProjectsRef = useMagnetic<HTMLButtonElement>(0.2);
  const resumeRef = useMagnetic<HTMLAnchorElement>(0.2);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let timer: ReturnType<typeof setInterval> | null = null;
    let isVisible = true;

    const startTimer = () => {
      if (timer !== null || !isVisible || document.hidden) return;
      timer = setInterval(() => {
        setCurrentPropIndex((prev) => (prev + 1) % propositions.length);
      }, 3500);
    };

    const stopTimer = () => {
      if (timer !== null) {
        clearInterval(timer);
        timer = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) stopTimer();
      else startTimer();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startTimer();
        else stopTimer();
      },
      { threshold: 0 }
    );

    observer.observe(section);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    startTimer();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      stopTimer();
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="min-h-screen relative flex flex-col justify-center items-center px-6 pt-24 pb-16 text-center overflow-hidden"
    >
      {/* Background Visual Element */}
      <WireframeGlobe />

      <div className="max-w-4xl mx-auto z-10 flex flex-col items-center">
        {/* Big name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-sans font-bold tracking-tight text-charcoal leading-none mb-6"
        >
          Rudra Prajapati
        </motion.h1>

        {/* Animated value propositions switcher */}
        <div className="h-16 sm:h-20 flex items-center justify-center mb-10 overflow-hidden max-w-2xl px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPropIndex}
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -15, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="text-lg sm:text-2xl font-semibold tracking-wide text-charcoal/85"
            >
              {propositions[currentPropIndex]}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bio summary */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl text-base sm:text-lg text-charcoal/85 leading-relaxed font-sans mb-8 text-balance"
        >
          4th-year B.Tech Computer Science student building clean, production-ready applications. Focused on applied AI systems, backend engineering, and user-first web development.
        </motion.p>

        {/* Technology Ribbon with monochrome logos */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-3 max-w-3xl mx-auto mb-10 text-xs sm:text-sm font-semibold tracking-wider text-charcoal/85 border-t border-b border-muted-brown/15 py-4.5 w-full uppercase"
        >
          <div className="flex items-center gap-1.5">
            <PythonIcon className="w-3.5 h-3.5 text-charcoal/80" />
            <span>Python</span>
          </div>
          <span className="text-charcoal/20 select-none">•</span>
          <div className="flex items-center gap-1.5">
            <JavaIcon className="w-3.5 h-3.5 text-charcoal/80" />
            <span>Java</span>
          </div>
          <span className="text-charcoal/20 select-none">•</span>
          <div className="flex items-center gap-1.5">
            <JavaIcon className="w-3.5 h-3.5 text-charcoal/80" />
            <span>Advanced Java</span>
          </div>
          <span className="text-charcoal/20 select-none">•</span>
          <div className="flex items-center gap-1.5">
            <CppIcon className="w-3.5 h-3.5 text-charcoal/80" />
            <span>C++</span>
          </div>
          <span className="text-charcoal/20 select-none">•</span>
          <div className="flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5 text-charcoal/80" />
            <span>SQL</span>
          </div>
          <span className="text-charcoal/20 select-none">•</span>
          <div className="flex items-center gap-1.5">
            <FlutterIcon className="w-3.5 h-3.5 text-charcoal/80" />
            <span>Flutter</span>
          </div>
        </motion.div>

        {/* Trust Signals Row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-sm font-semibold tracking-wider uppercase text-charcoal/75 mb-12"
        >
          <span>AI Engineering &amp; Software Development</span>
          <span className="text-charcoal/35 select-none">•</span>
          <span>Ahmedabad, India</span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center"
        >
          <motion.button
            ref={viewProjectsRef}
            onClick={() => scrollTo("projects")}
            whileHover={{ scale: 1.025 }}
            whileTap={{ scale: 0.975 }}
            className="w-full sm:w-auto px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-warm-beige bg-charcoal hover:bg-muted-brown rounded-full transition-all duration-300 shadow-md flex items-center justify-center gap-2"
          >
            Explore Projects
            <ArrowDown className="w-4 h-4" />
          </motion.button>
          
          <motion.a
            href="/resume/Rudra_Prajapati_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            ref={resumeRef}
            whileHover={{ scale: 1.025 }}
            whileTap={{ scale: 0.975 }}
            className="w-full sm:w-auto px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-charcoal bg-warm-white hover:bg-soft-cream border border-muted-brown/10 rounded-full transition-all duration-300 flex items-center justify-center gap-2"
          >
            View Resume
            <FileText className="w-4 h-4 text-charcoal/80" />
          </motion.a>
        </motion.div>
      </div>

      {/* Floating scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        onClick={() => scrollTo("about")}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs font-medium uppercase tracking-widest text-charcoal/40"
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-1.5 h-6 rounded-full bg-charcoal/30 flex justify-center p-0.5"
        >
          <span className="w-0.5 h-1.5 rounded-full bg-charcoal/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}

import React, { memo } from "react";
export default memo(Hero);
