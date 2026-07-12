"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  UserCheck,
  Target,
  GraduationCap,
  Sparkles,
  Trophy,
  Award,
  Code2,
  BookOpen,
} from "lucide-react";
import { resumeData } from "@/data/resumeData";

export const About: React.FC = () => {
  const { personal, education } = resumeData;

  return (
    <section
      id="about"
      className="py-20 md:py-28 relative border-t border-slate-200/50 dark:border-slate-800/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Profile Overview</span>
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
            About <span className="text-cyan-500 dark:text-cyan-400">Me</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Dedicated software engineering student combining academic excellence
            with real-world project development, cloud certifications, and leadership.
          </p>
        </div>

        {/* Top Grid: Detailed Summary + Career Objective */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Detailed Summary Card */}
          <motion.div
            className="lg:col-span-7 rounded-3xl p-8 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800/80 shadow-lg space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Professional Summary
              </h3>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {personal.summary}
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                Full-Stack Architecture
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                IoT & Smart Home Systems
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                AWS Cloud Architecture
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                Japanese Ambassador (JLPT N5)
              </span>
            </div>
          </motion.div>

          {/* Career Objective Card */}
          <motion.div
            className="lg:col-span-5 rounded-3xl p-8 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 dark:from-slate-900/90 dark:to-slate-950 text-white border border-slate-800 shadow-xl space-y-4 flex flex-col justify-between"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">Career Objective</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                {personal.careerObjective}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-cyan-400 font-mono">
              <span>Goal: Impactful Engineering</span>
              <span>Available 2024 - 2028</span>
            </div>
          </motion.div>
        </div>

        {/* Quick Facts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {personal.quickFacts.map((fact, index) => (
            <motion.div
              key={fact.label}
              className="group rounded-2xl p-6 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/70 dark:border-slate-800/70 hover:border-cyan-500/50 dark:hover:border-cyan-500/50 transition-all shadow-sm hover:shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <span className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">
                {fact.label}
              </span>
              <div className="text-3xl font-black text-slate-900 dark:text-white mt-1 group-hover:scale-105 transition-transform origin-left">
                {fact.value}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                {fact.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
