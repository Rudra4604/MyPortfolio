"use client";

import { motion } from "framer-motion";
import {
  Database,
  Cloud,
  Brain,
  GitBranch,
  Sparkles,
  Check,
  Code2,
  Globe,
  Layers,
} from "lucide-react";
import {
  PythonIcon,
  JavaIcon,
  CppIcon,
  FlutterIcon,
  FlaskIcon,
} from "@/components/brand-icons";

// Custom SVG components for C and Docker logos to maintain high visual polish
const CIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a4 4 0 1 0 0 8" />
  </svg>
);

const DockerIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M13.983 8.871h-1.996V6.885h1.996v1.986zm-2.89 0H9.097V6.885h1.996v1.986zm0-2.89H9.097V3.996h1.996v1.985zm-2.89 2.89H6.207V6.885h1.996v1.986zm0-2.89H6.207V3.996h1.996v1.985zm-2.89 2.89H3.317V6.885h1.996v1.986zm0-2.89H3.317V3.996h1.996v1.985zm8.67 5.78h-1.996v-1.986h1.996v1.986zm-2.89 0H9.097v-1.986h1.996v1.986zm-2.89 0H6.207v-1.986h1.996v1.986zm-2.89 0H3.317v-1.986h1.996v1.986zm19.38-4.48c-.28-.53-.78-.89-1.37-.99-1.07-.18-2.02.48-2.31 1.48-.19.66-.56 1.25-1.08 1.71-.53.47-1.18.79-1.89.92V9.87h-1.996v4.18H1.383c-.76 0-1.38.62-1.38 1.38v.99c0 4.14 3.36 7.5 7.5 7.5 5.56 0 10.23-3.62 11.83-8.62.97-.24 1.78-.9 2.21-1.78.43-.88.46-1.89.06-2.8z" />
  </svg>
);

function Skills() {
  const codingLanguages = [
    { name: "Python", icon: PythonIcon },
    { name: "Java", icon: JavaIcon },
    { name: "Advanced Java", icon: JavaIcon },
    { name: "C", icon: CIcon },
    { name: "C++", icon: CppIcon },
    { name: "SQL", icon: Database },
  ];

  const coreStack = [
    { name: "Python", icon: PythonIcon },
    { name: "Flask", icon: FlaskIcon },
    { name: "SQL / SQLite", icon: Database },
    { name: "HTML / CSS / JS", icon: Code2 },
    { name: "Git & GitHub", icon: GitBranch },
    { name: "REST APIs", icon: Globe },
    { name: "Flutter", icon: FlutterIcon },
  ];

  const csFoundations = [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
  ];

  const learning = [
    { name: "LLM & RAG Systems", icon: Brain },
    { name: "System Design", icon: Layers },
    { name: "Docker", icon: DockerIcon },
    { name: "Cloud Deployment", icon: Cloud },
  ];

  return (
    <section id="skills" className="py-24 bg-soft-cream/15 border-b border-muted-brown/10 relative">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-xl mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-subtle-gold font-semibold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-charcoal">
            Technical Skills
          </h2>
          <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed font-sans">
            Technologies and computer science fundamentals I use to build reliable software.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
          
          {/* Card 1: Programming Languages (left, 8 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            whileHover={{ y: -4, borderColor: "rgba(212,175,55,0.45)", boxShadow: "0 10px 20px -8px rgba(109,95,84,0.12)" }}
            className="p-7 sm:p-8 bg-warm-white border border-muted-brown/10 rounded-[18px] shadow-2xs transition-[border-color,box-shadow] duration-250 lg:col-span-8 flex flex-col"
          >
            <div>
              <span className="text-[10px] text-subtle-gold font-bold uppercase tracking-widest">
                LANGUAGES
              </span>
              <h3 className="text-base sm:text-lg font-bold text-charcoal mt-1">
                Programming Languages
              </h3>
              <p className="text-sm sm:text-[15px] text-charcoal/80 mt-1.5 leading-relaxed">
                Languages I use across backend systems, coursework, and problem solving.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2.5 mt-6">
              {codingLanguages.map((skill, sIdx) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={sIdx}
                    whileHover={{ scale: 1.03, borderColor: "rgba(212,175,55,0.4)" }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center gap-2 px-3.5 py-2 bg-warm-white border border-muted-brown/10 rounded-full shadow-3xs transition-transform duration-250"
                  >
                    <Icon className="w-4 h-4 text-charcoal/75 flex-shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-charcoal/90">{skill.name}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Card 2: Core Stack (right, 4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 }}
            whileHover={{ y: -4, borderColor: "rgba(212,175,55,0.45)", boxShadow: "0 10px 20px -8px rgba(109,95,84,0.12)" }}
            className="p-7 sm:p-8 bg-warm-white border border-subtle-gold/25 rounded-[18px] shadow-2xs transition-[border-color,box-shadow] duration-250 lg:col-span-4 flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] text-subtle-gold font-bold uppercase tracking-widest">
                CORE STACK
              </span>
              <h3 className="text-base sm:text-lg font-bold text-charcoal mt-1">
                Core Stack
              </h3>
              <p className="text-sm sm:text-[15px] text-charcoal/80 mt-1.5 leading-relaxed">
                Technologies I use most while building projects.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2.5 mt-6">
              {coreStack.map((skill, sIdx) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={sIdx}
                    whileHover={{ scale: 1.03, borderColor: "rgba(212,175,55,0.4)" }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center gap-2 px-3.5 py-2 bg-soft-cream/25 border border-subtle-gold/15 rounded-full shadow-3xs transition-transform duration-250"
                  >
                    <Icon className="w-4 h-4 text-charcoal/75 flex-shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-charcoal/90">{skill.name}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Card 3: CS Fundamentals (left, 8 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            whileHover={{ y: -4, borderColor: "rgba(212,175,55,0.45)", boxShadow: "0 10px 20px -8px rgba(109,95,84,0.12)" }}
            className="p-7 sm:p-8 bg-warm-white border border-muted-brown/10 rounded-[18px] shadow-2xs transition-[border-color,box-shadow] duration-250 lg:col-span-8 flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] text-subtle-gold font-bold uppercase tracking-widest">
                FOUNDATIONS
              </span>
              <h3 className="text-base sm:text-lg font-bold text-charcoal mt-1 mb-5">
                Computer Science Fundamentals
              </h3>
            </div>
            
            <div className="space-y-3">
              {csFoundations.map((item, index) => (
                <div key={index} className="flex items-center gap-2.5 py-0.5 text-sm sm:text-[15px] text-charcoal/85 font-semibold leading-relaxed select-none">
                  <Check className="w-4 h-4 text-subtle-gold flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 4: Currently Learning (right, 4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
            whileHover={{ y: -4, borderColor: "rgba(212,175,55,0.45)", boxShadow: "0 10px 20px -8px rgba(109,95,84,0.12)" }}
            className="p-7 sm:p-8 bg-warm-white border border-muted-brown/10 rounded-[18px] shadow-2xs transition-[border-color,box-shadow] duration-250 lg:col-span-4 flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] text-subtle-gold font-bold uppercase tracking-widest">
                LEARNING
              </span>
              <h3 className="text-base sm:text-lg font-bold text-charcoal mt-1 mb-5">
                Currently Learning
              </h3>
            </div>
            
            <div>
              <div className="flex flex-wrap gap-2.5 mb-5">
                {learning.map((skill, sIdx) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={sIdx}
                      whileHover={{ scale: 1.03, borderColor: "rgba(212,175,55,0.4)" }}
                      transition={{ duration: 0.25 }}
                      className="flex items-center gap-2 px-3.5 py-2 bg-warm-white border border-muted-brown/10 rounded-full shadow-3xs transition-transform duration-250"
                    >
                      <Icon className="w-4 h-4 text-charcoal/75 flex-shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-charcoal/90">{skill.name}</span>
                    </motion.div>
                  );
                })}
              </div>
              <p className="text-sm sm:text-[15px] text-charcoal/80 font-medium border-t border-muted-brown/10 pt-3.5 leading-relaxed">
                Continuously exploring modern software engineering tools.
              </p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

import React, { memo } from "react";
export default memo(Skills);
