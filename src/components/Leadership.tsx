"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, Sparkles, Users, Award } from "lucide-react";
import { resumeData } from "@/data/resumeData";

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe className="w-6 h-6 text-cyan-500" />,
  Sparkles: <Sparkles className="w-6 h-6 text-amber-500" />,
};

export const Leadership: React.FC = () => {
  const { leadership } = resumeData;

  return (
    <section
      id="leadership"
      className="py-20 md:py-28 relative border-t border-slate-200/50 dark:border-slate-800/50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
            <Users className="w-3.5 h-3.5" />
            <span>Campus &amp; Technical Leadership</span>
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
            Leadership &amp; <span className="text-cyan-500 dark:text-cyan-400">Responsibility</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Representing KIET Group of Institutions in intercultural language exchange and technical project presentations.
          </p>
        </div>

        {/* Leadership Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {leadership.map((item, idx) => (
            <motion.div
              key={item.title}
              className="rounded-3xl p-8 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800/80 hover:border-cyan-500/50 transition-all shadow-md space-y-5 flex flex-col justify-between"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center">
                    {iconMap[item.iconName] || <Globe className="w-6 h-6 text-cyan-500" />}
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-cyan-500/15 to-blue-500/15 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                    {item.status}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 mt-1">
                    {item.organization}
                  </p>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span>KIET Group of Institutions</span>
                <span className="font-mono text-cyan-500">Active Role</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
