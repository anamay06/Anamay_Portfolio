"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Download,
  Mail,
  ArrowRight,
  Phone,
  Sparkles,
  Award,
  Terminal,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { resumeData } from "@/data/resumeData";

export const Hero: React.FC = () => {
  const { personal } = resumeData;

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center justify-center overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typography & CTAs */}
          <motion.div
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-cyan-500/10 dark:bg-cyan-400/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
              <span>Seeking Software Engineering Opportunities</span>
              <Sparkles className="w-3.5 h-3.5" />
            </div>

            {/* Main Title */}
            <div className="space-y-2">
              <p className="text-sm font-mono tracking-widest uppercase text-slate-500 dark:text-slate-400">
                Hello, World! I am
              </p>
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                Anamay{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500">
                  Shukla
                </span>
              </h1>
              <h2 className="text-lg sm:text-2xl font-semibold text-slate-700 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 pt-1">
                {personal.title}
              </h2>
            </div>

            {/* Short Introduction */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Computer Science & Information Technology undergraduate at{" "}
              <strong className="text-slate-900 dark:text-white font-semibold">
                KIET Group of Institutions (8.8 CGPA)
              </strong>
              . Passionate about engineering high-performance web applications,
              intelligent IoT automation platforms, and full-stack cloud
              systems.
            </p>

            {/* Quick Location & Contact Info */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-cyan-500" />
                {personal.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                3x AWS Certified Practitioner & CloudOps
              </span>
            </div>

            {/* Call to Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm border border-slate-300 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <Mail className="w-4 h-4 text-cyan-500" />
                <span>Contact Me</span>
              </a>

              <a
                href="#resume"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm border border-cyan-500/30 dark:border-cyan-500/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/20 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Media Icons */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-2">
                Connect:
              </span>
              <a
                href={`mailto:${personal.email}`}
                aria-label="Email Anamay Shukla"
                className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 hover:border-cyan-500/40 transition-all shadow-xs"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 hover:border-cyan-500/40 transition-all shadow-xs"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 hover:border-cyan-500/40 transition-all shadow-xs"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`tel:${personal.phone}`}
                aria-label="Call Anamay Shukla"
                className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 hover:border-cyan-500/40 transition-all shadow-xs"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Premium Interactive Profile Photo / Card Showcase */}
          <motion.div
            className="lg:col-span-5 flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative w-full max-w-md">
              {/* Animated Glow Border Frame */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 opacity-30 dark:opacity-40 blur-xl animate-pulse" />

              <div className="relative rounded-3xl p-6 sm:p-8 bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-slate-200/80 dark:border-slate-800/80 shadow-2xl space-y-6">
                {/* Top Window Dots */}
                <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800/60 pb-4">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
                    anamay-shukla.profile
                  </span>
                </div>

                {/* Avatar Placeholder Showcase */}
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="relative">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 p-1 shadow-xl">
                      <div className="w-full h-full rounded-xl bg-slate-950 flex flex-col items-center justify-center text-white">
                        <span className="text-3xl sm:text-4xl font-black tracking-tight bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                          AS
                        </span>
                        <span className="text-[10px] font-mono text-cyan-300/80 tracking-widest uppercase mt-1">
                          IT &apos;28
                        </span>
                      </div>
                    </div>
                    {/* Floating verified badge */}
                    <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-2 rounded-xl shadow-lg border border-white dark:border-slate-900">
                      <Award className="w-4 h-4" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      Anamay Shukla
                    </h3>
                    <p className="text-xs font-mono text-cyan-600 dark:text-cyan-400 mt-0.5">
                      KIET Group of Institutions • B.Tech IT
                    </p>
                  </div>
                </div>

                {/* Key Resume Highlights Card Mini-Grid */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Academic CGPA
                    </div>
                    <div className="text-lg font-black text-slate-900 dark:text-white mt-0.5">
                      8.8 / 10.0
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Problems Solved
                    </div>
                    <div className="text-lg font-black text-slate-900 dark:text-white mt-0.5">
                      200+
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      AWS Certifications
                    </div>
                    <div className="text-lg font-black text-cyan-600 dark:text-cyan-400 mt-0.5">
                      3 Certified
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Tech Competitions
                    </div>
                    <div className="text-lg font-black text-emerald-600 dark:text-emerald-400 mt-0.5">
                      Rank #1
                    </div>
                  </div>
                </div>

                {/* Live Status Pill */}
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-cyan-700 dark:text-cyan-300 font-medium">
                    <Terminal className="w-4 h-4 text-cyan-500" />
                    Focus: Full-Stack & Smart Home IoT
                  </span>
                  <span className="font-mono text-[11px] text-cyan-600 dark:text-cyan-400">
                    Syncora & AIM
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
