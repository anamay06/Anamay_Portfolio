"use client";

import React from "react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white space-y-4">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 animate-spin opacity-80 blur-md" />
        <div className="relative w-full h-full rounded-2xl bg-slate-950 flex items-center justify-center font-black text-lg text-cyan-400">
          AS
        </div>
      </div>
      <p className="text-xs font-mono tracking-widest uppercase text-slate-400 animate-pulse">
        Loading Portfolio...
      </p>
    </div>
  );
}
