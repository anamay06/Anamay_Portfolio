"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, CheckCircle, ShieldCheck, Cloud, Cpu } from "lucide-react";
import { resumeData } from "@/data/resumeData";

export const Certifications: React.FC = () => {
  const { certifications } = resumeData;

  return (
    <section
      id="certifications"
      className="py-20 md:py-28 relative border-t border-slate-200/50 dark:border-slate-800/50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified Credentials</span>
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
            Industry <span className="text-cyan-500 dark:text-cyan-400">Certifications</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Validated Amazon Web Services (AWS) certifications spanning Cloud
            Architecture, Artificial Intelligence, and Cloud Operations.
          </p>
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.code}
              className="group relative rounded-3xl p-6 sm:p-8 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800/80 hover:border-cyan-500/50 transition-all shadow-md flex flex-col justify-between overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
            >
              {/* Top gradient strip */}
              <div
                className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${cert.badgeColor}`}
              />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                    <Award className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                    {cert.code}
                  </span>
                </div>

                <div>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    {cert.issuer}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>

              {/* Status Footer */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4" />
                  Verified Certification
                </span>
                <span className="font-mono text-slate-400">Active</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
