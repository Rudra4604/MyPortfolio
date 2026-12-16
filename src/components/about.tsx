"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Sparkles, Target, BookOpen, Zap, Compass } from "lucide-react";

function About() {
  const milestones = [
    {
      year: "2023 — 2027 (Expected)",
      title: "Bachelor of Technology in Computer Science & Engineering",
      institution: "GLS University, Ahmedabad",
      description: "Studying core computer science fundamentals including Data Structures, OOP, DBMS, Operating Systems, and Computer Networks.",
      icon: GraduationCap,
    },
    {
      year: "2024",
      title: "Deep Dive into AI & Web Architectures",
      institution: "Self-Guided Projects",
      description: "Built Python/Flask backend services and integrated machine learning and retrieval workflows with modern web interfaces.",
      icon: Sparkles,
    },
    {
      year: "2025 — 2026",
      title: "Building Real-World AI & Software Systems",
      institution: "Active Project Development",
      description: "Engineered Daily Brew (an IDF-weighted RAG assistant and order-support CLI) alongside AuraBeautyAI and full-stack web applications.",
      icon: Award,
    },
    {
      year: "Next Chapter",
      title: "Software Engineering & Continuous Growth",
      description: "Preparing for software development roles by building production-grade projects, refining system design skills, and shipping practical software.",
      icon: Compass,
    },
  ];

  return (
    <section id="about" className="py-24 bg-soft-cream/40">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Story converted to visual cards */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-xs uppercase tracking-widest text-subtle-gold font-semibold"
            >
              Overview
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-charcoal"
            >
              Building software that solves real-world problems.
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {/* Card 1: Current Focus */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ y: -4 }}
                className="p-4 bg-warm-white border border-muted-brown/10 rounded-2xl shadow-xs space-y-2 hover:border-subtle-gold/30 hover:shadow-sm transition-[border-color,box-shadow] duration-300 flex flex-col justify-between min-h-[148px]"
              >
                <div className="p-2 w-fit rounded-lg bg-soft-cream border border-muted-brown/5 text-subtle-gold">
                  <Target className="w-4.5 h-4.5" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-charcoal">Current Focus</h3>
                  <p className="text-sm sm:text-[15px] text-charcoal/85 leading-relaxed font-sans font-medium">
                    Building full-stack web applications and applied AI systems while strengthening backend architecture and database design.
                  </p>
                </div>
              </motion.div>

              {/* Card 2: Currently Learning */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ y: -4 }}
                className="p-4 bg-warm-white border border-muted-brown/10 rounded-2xl shadow-xs space-y-2 hover:border-subtle-gold/30 hover:shadow-sm transition-[border-color,box-shadow] duration-300 flex flex-col justify-between min-h-[148px]"
              >
                <div className="p-2 w-fit rounded-lg bg-soft-cream border border-muted-brown/5 text-subtle-gold">
                  <BookOpen className="w-4.5 h-4.5" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-charcoal">Currently Learning</h3>
                  <p className="text-sm sm:text-[15px] text-charcoal/85 leading-relaxed font-sans font-medium">
                    Mastering Data Structures &amp; Algorithms, Python backend workflows, SQL, and modern software engineering practices.
                  </p>
                </div>
              </motion.div>

              {/* Card 3: What Drives Me */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ y: -4 }}
                className="p-4 bg-warm-white border border-muted-brown/10 rounded-2xl shadow-xs space-y-2 hover:border-subtle-gold/30 hover:shadow-sm transition-[border-color,box-shadow] duration-300 flex flex-col justify-between min-h-[148px]"
              >
                <div className="p-2 w-fit rounded-lg bg-soft-cream border border-muted-brown/5 text-subtle-gold">
                  <Zap className="w-4.5 h-4.5" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-charcoal">What Drives Me</h3>
                  <p className="text-sm sm:text-[15px] text-charcoal/85 leading-relaxed font-sans font-medium">
                    Solving real-world problems by shipping clean, reliable, and user-focused software applications.
                  </p>
                </div>
              </motion.div>

              {/* Card 4: Fun Facts */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                whileHover={{ y: -4 }}
                className="p-4 bg-warm-white border border-muted-brown/10 rounded-2xl shadow-xs space-y-2 hover:border-subtle-gold/30 hover:shadow-sm transition-[border-color,box-shadow] duration-300 flex flex-col justify-between min-h-[148px]"
              >
                <div className="p-2 w-fit rounded-lg bg-soft-cream border border-muted-brown/5 text-subtle-gold">
                  <Compass className="w-4.5 h-4.5" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-charcoal">Fun Facts</h3>
                  <p className="text-sm sm:text-[15px] text-charcoal/85 leading-relaxed font-sans font-medium">
                    • Learn best by building real, working projects.
                    <br />
                    • Use AI tools intentionally to accelerate workflows.
                    <br />
                    • Favor practical engineering over pure theory.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column: My Journey Timeline in a premium container */}
          <div className="lg:col-span-7 bg-warm-white border border-muted-brown/10 rounded-3xl p-6 sm:p-8 shadow-xs relative">
            <div className="flex items-center gap-2 mb-8 border-b border-muted-brown/5 pb-4">
              <Compass className="w-4 h-4 text-subtle-gold" />
              <h3 className="text-base font-bold text-charcoal uppercase tracking-wider">My Journey</h3>
            </div>

            <div className="relative pl-0 pt-2">
              {/* Timeline Line indicator - Center aligned with circle markers (14px on mobile, 18px on sm+) */}
              <div className="absolute left-3.5 sm:left-4.5 top-2 bottom-2 w-[1px] bg-muted-brown/15" />

              <div className="space-y-6">
                {milestones.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="relative pl-10 sm:pl-12 group"
                    >
                      {/* Circle Node on Timeline - Centers perfectly with line (left-0.5 = 2px, sm:left-1.5 = 6px) */}
                      <div className="absolute left-0.5 sm:left-1.5 top-1.5 w-6 h-6 rounded-full border border-muted-brown/20 bg-warm-white flex items-center justify-center group-hover:border-subtle-gold transition-colors duration-300">
                        <Icon className="w-3 h-3 text-muted-brown group-hover:text-subtle-gold transition-colors duration-300" />
                      </div>

                      <div className="space-y-1">
                        <span className="inline-block text-[11px] sm:text-xs font-bold tracking-wider uppercase text-subtle-gold">
                          {item.year}
                        </span>
                        <h4 className="text-sm sm:text-base font-bold text-charcoal group-hover:text-muted-brown transition-colors duration-300">
                          {item.title}
                        </h4>
                        {item.institution && (
                          <p className="text-xs text-charcoal/60 font-semibold font-sans">
                            {item.institution}
                          </p>
                        )}
                        <p className="text-sm sm:text-[15px] text-charcoal/80 leading-relaxed font-sans pt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}

import React, { memo } from "react";
export default memo(About);
