"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Download,
  Eye,
  CheckCircle2,
  Award,
  Sparkles,
} from "lucide-react";
import { resumeData } from "@/data/resumeData";

export const ResumeSection: React.FC = () => {
  const { personal, education, skillCategories, certifications } = resumeData;

  const handlePrintOrDownload = () => {
    window.print();
  };

  return (
    <section
      id="resume"
      className="py-20 md:py-28 relative border-t border-slate-200/50 dark:border-slate-800/50"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
            <FileText className="w-3.5 h-3.5" />
            <span>Interactive Resume</span>
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
            Curriculum <span className="text-cyan-500 dark:text-cyan-400">Vitae</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Preview the verified content of my resume below or download a formatted copy for ATS evaluation.
          </p>

          <div className="pt-4 flex items-center justify-center gap-4">
            <button
              onClick={handlePrintOrDownload}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download &amp; Print Resume</span>
            </button>
          </div>
        </div>

        {/* Interactive Document Preview Card */}
        <motion.div
          className="rounded-3xl p-8 sm:p-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-8 print:border-none print:shadow-none print:p-0"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Header Block */}
          <div className="border-b border-slate-200 dark:border-slate-800 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                {personal.name}
              </h3>
              <p className="text-sm font-semibold text-cyan-600 dark:text-cyan-400 mt-1">
                {personal.title}
              </p>
            </div>
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400 space-y-1 sm:text-right">
              <div>{personal.email}</div>
              <div>{personal.phone}</div>
              <div>{personal.location}</div>
            </div>
          </div>

          {/* Summary Section */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Professional Summary
            </h4>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {personal.summary}
            </p>
          </div>

          {/* Education Block */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Education
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 space-y-1"
                >
                  <div className="flex justify-between items-center text-xs font-semibold text-slate-900 dark:text-white">
                    <span>{edu.institution}</span>
                    <span className="font-mono text-cyan-600 dark:text-cyan-400">
                      {edu.score}
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    {edu.degree} ({edu.period})
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Technical Skills Summary */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Technical Skills Summary
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {skillCategories.map((cat) => (
                <div
                  key={cat.title}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-700/50"
                >
                  <span className="font-bold text-slate-900 dark:text-white block mb-1">
                    {cat.title}:
                  </span>
                  <span className="text-slate-600 dark:text-slate-300">
                    {cat.skills.map((s) => s.name).join(", ")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* AWS Certifications Block */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              Certifications
            </h4>
            <div className="flex flex-wrap gap-2">
              {certifications.map((cert) => (
                <span
                  key={cert.code}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20"
                >
                  <Award className="w-3.5 h-3.5" />
                  {cert.code}: {cert.title}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
