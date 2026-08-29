"use client";

import React from "react";
import { motion } from "framer-motion";
import { profileData } from "@/data/profile";
import MangaCard from "./ui/MangaCard";
import Badge from "./ui/Badge";
import { Zap, Activity } from "lucide-react";

export default function CurrentlyLearning() {
  const { currentlyLearning } = profileData;

  const getProgressBar = (progress: number) => {
    const filledCount = Math.round(progress / 10);
    const emptyCount = 10 - filledCount;
    return `[${"■".repeat(filledCount)}${"□".repeat(emptyCount)}] ${progress}%`;
  };

  return (
    <section id="upgrades" className="py-24 px-6 max-w-6xl mx-auto relative">
      {/* Outlined Japanese Katakana SFX - Pipipi (Compilation Transfer) */}
      <div
        className="absolute right-12 top-20 font-display text-5xl font-black text-transparent select-none rotate-[-6deg] opacity-25 pointer-events-none tracking-widest hidden md:block"
        style={{ WebkitTextStroke: "1px var(--ctp-sky)" }}
      >
        ピピピ...
      </div>

      {/* Chapter Header */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="font-mono text-xs uppercase tracking-widest text-ctp-mauve border-b border-ctp-overlay0/40 pb-2 mb-16 w-60 flex items-center gap-2"
      >
        <Zap className="w-3.5 h-3.5 text-ctp-pink" />
        <span>SCENE 05.5 // SYSTEM_UPGRADES</span>
      </motion.div>

      {/* Centered Symmetric flex layout of Learning Upgrade Slots */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentlyLearning.map((module, index) => (
          <div key={index} className="h-full">
            <MangaCard className="bg-ctp-mantle/90 flex flex-col justify-between h-full p-6">
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[9px] text-ctp-mauve uppercase tracking-widest font-semibold flex items-center gap-1">
                      <Activity className="w-3 h-3 text-ctp-green animate-pulse" />
                      <span>{module.status}</span>
                    </span>
                    <Badge variant="accent" size="sm">
                      SLOT_0{index + 1}
                    </Badge>
                  </div>

                  {/* Module title */}
                  <h3 className="font-display text-base font-bold text-ctp-text uppercase tracking-wide mb-3 leading-snug">
                    {module.title}
                  </h3>

                  {/* Subtitle / Description */}
                  <p className="font-sans text-xs text-ctp-subtext0 mb-6 leading-relaxed font-light">
                    {module.description}
                  </p>
                </div>

                {/* Monospace status loaders */}
                <div className="font-mono text-[10px] text-ctp-blue border-t border-ctp-surface1/60 pt-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-ctp-mauve text-[9px]">{"// KNOWLEDGE_TRANSFER"}</span>
                    <span className="text-ctp-sky font-bold text-[9px]">{module.progress}%</span>
                  </div>
                  <div className="w-full bg-ctp-crust rounded-full h-1.5 overflow-hidden border border-ctp-surface1 mb-1.5">
                    <div
                      className="bg-gradient-to-r from-ctp-blue to-ctp-mauve h-full rounded-full transition-all duration-500"
                      style={{ width: `${module.progress}%` }}
                    />
                  </div>
                  <span className="block text-ctp-overlay1 tracking-wider text-[8px]">
                    {getProgressBar(module.progress)}
                  </span>
                </div>
              </div>
            </MangaCard>
          </div>
        ))}
      </div>
    </section>
  );
}
