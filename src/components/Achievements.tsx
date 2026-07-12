"use client";

import React from "react";
import { motion } from "framer-motion";
import { Trophy, Code, Award, GraduationCap, Sparkles } from "lucide-react";
import { resumeData } from "@/data/resumeData";

const iconMap: Record<string, React.ReactNode> = {
  Trophy: <Trophy className="w-6 h-6 text-amber-500" />,
  Code: <Code className="w-6 h-6 text-cyan-500" />,
  Award: <Award className="w-6 h-6 text-emerald-500" />,
  GraduationCap: <GraduationCap className="w-6 h-6 text-purple-500" />,
};

export const Achievements: React.FC = () => {
  const { achievements } = resumeData;

  return (
    <section
      id="achievements"
      className="py-20 md:py-28 relative border-t border-slate-200/50 dark:border-slate-800/50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
            <Trophy className="w-3.5 h-3.5" />
            <span>Honors &amp; Milestones</span>
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
            Key <span className="text-cyan-500 dark:text-cyan-400">Achievements</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Highlights from competitive technical competitions, algorithm challenges, and academic performance.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {achievements.map((item, idx) => (
            <motion.div
              key={item.title}
              className="group rounded-3xl p-6 sm:p-8 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800/80 hover:border-cyan-500/50 transition-all shadow-md flex items-start gap-5"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                {iconMap[item.iconName] || <Trophy className="w-6 h-6 text-cyan-500" />}
              </div>

              <div className="space-y-1.5">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-black tracking-wide bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-xs">
                  {item.metric}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white pt-1">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
