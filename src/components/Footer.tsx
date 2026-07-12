"use client";

import React from "react";
import { ArrowUp, Heart, Sparkles } from "lucide-react";
import { resumeData } from "@/data/resumeData";

export const Footer: React.FC = () => {
  const { personal } = resumeData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-200/60 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/50 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand & Copyright */}
        <div className="space-y-1 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <span className="w-6 h-6 rounded-md bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white text-xs font-black">
              AS
            </span>
            <span className="font-bold text-slate-900 dark:text-white">
              {personal.name}
            </span>
            <span className="text-xs font-mono text-cyan-500">• Portfolio</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} {personal.name}. Built with React, Next.js App Router, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>

        {/* Quick Nav Links */}
        <div className="flex flex-wrap justify-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-400">
          <a href="#about" className="hover:text-cyan-500 transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-cyan-500 transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-cyan-500 transition-colors">
            Projects
          </a>
          <a href="#experience" className="hover:text-cyan-500 transition-colors">
            Experience
          </a>
          <a href="#resume" className="hover:text-cyan-500 transition-colors">
            Resume
          </a>
          <a href="#contact" className="hover:text-cyan-500 transition-colors">
            Contact
          </a>
        </div>

        {/* Back to Top Button */}
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-cyan-500 hover:border-cyan-500/40 transition-all shadow-xs"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
};
