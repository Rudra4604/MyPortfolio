"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useMagnetic } from "@/hooks/use-magnetic";

function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const talkRef = useMagnetic<HTMLButtonElement>(0.2);

  useEffect(() => {
    let sectionOffsets: { id: string; top: number; height: number }[] = [];

    const calculateOffsets = () => {
      const sections = ["hero", "about", "skills", "projects", "certifications", "contact"];
      sectionOffsets = sections.map((id) => {
        const el = document.getElementById(id);
        return {
          id,
          top: el ? el.offsetTop : 0,
          height: el ? el.offsetHeight : 0,
        };
      });
    };

    // Calculate initial offsets after a short delay to ensure DOM is fully layout-ed
    const timer = setTimeout(calculateOffsets, 200);

    let ticking = false;
    let rafId: number | null = null;

    const updateScrollState = () => {
      ticking = false;
      const isScrolled = window.scrollY > 20;
      setScrolled((prev) => (prev === isScrolled ? prev : isScrolled));

      const scrollPosition = window.scrollY + 200;
      for (const section of sectionOffsets) {
        if (scrollPosition >= section.top && scrollPosition < section.top + section.height) {
          setActiveSection((prev) => (prev === section.id ? prev : section.id));
          break;
        }
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        rafId = requestAnimationFrame(updateScrollState);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", calculateOffsets, { passive: true });

    return () => {
      clearTimeout(timer);
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", calculateOffsets);
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Credentials", id: "certifications" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 py-4 transition-[background-color,box-shadow,border-color] duration-300",
        scrolled
          ? "bg-warm-beige/95 border-b border-muted-brown/10 shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollTo("hero")}
          className="text-charcoal font-sans text-sm tracking-widest font-semibold hover:opacity-80 transition-opacity uppercase"
        >
          RUDRA.DEV
        </button>

        {/* Links */}
        <nav className="hidden md:flex items-center space-x-8 text-sm">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={cn(
                "relative py-1 text-charcoal/70 hover:text-charcoal transition-colors",
                activeSection === item.id && "text-charcoal font-medium"
              )}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-subtle-gold rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Action Button */}
        <div>
          <button
            ref={talkRef}
            onClick={() => scrollTo("contact")}
            className="px-5 py-2 text-xs font-medium uppercase tracking-wider text-warm-beige bg-charcoal hover:bg-muted-brown rounded-full transition-colors shadow-sm"
          >
            Let&apos;s Talk
          </button>
        </div>
      </div>
    </header>
  );
}

import React, { memo } from "react";
export default memo(Navbar);
