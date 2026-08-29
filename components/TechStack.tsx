"use client";

import React from "react";
import { motion } from "framer-motion";
import { profileData } from "@/data/profile";
import MangaCard from "./ui/MangaCard";
import { Cpu } from "lucide-react";

export default function TechStack() {
  const { techStack } = profileData;

  return (
    <section id="techstack" className="py-24 px-6 max-w-6xl mx-auto relative">
      {/* Outlined Japanese Katakana SFX - Doon (System Loadout Activation) */}
      <div
        className="absolute right-12 top-20 font-display text-5xl font-black text-transparent select-none rotate-[8deg] opacity-25 pointer-events-none tracking-widest hidden md:block"
        style={{ WebkitTextStroke: "1px var(--ctp-sky)" }}
      >
        ドォン!
      </div>

      {/* Chapter header */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="font-mono text-xs uppercase tracking-widest text-ctp-mauve border-b border-ctp-overlay0/40 pb-2 mb-16 w-56 flex items-center gap-2"
      >
        <Cpu className="w-3.5 h-3.5 text-ctp-pink" />
        <span>SCENE 05 // SYSTEM_LOADOUT</span>
      </motion.div>

      {/* Loadout Grid matching layout specification */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {techStack.map((group, index) => (
          <MangaCard key={index} className="bg-ctp-mantle/90 flex flex-col h-full p-5">
            <div>
              {/* Category Name */}
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-ctp-overlay0/20">
                <h3 className="font-display text-xs font-bold text-ctp-pink uppercase tracking-wider">
                  {group.category}
                </h3>
                <span className="font-mono text-[9px] text-ctp-overlay0">0{index + 1}</span>
              </div>

              {/* Skills List */}
              <ul className="space-y-2 font-mono text-xs text-ctp-subtext0">
                {group.skills.map((skill, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 group/skill hover:text-ctp-blue transition-colors"
                  >
                    <span className="text-ctp-blue text-[8px] group-hover/skill:text-ctp-pink transition-colors">
                      ■
                    </span>
                    <span className="text-ctp-text group-hover/skill:translate-x-0.5 transition-transform">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </MangaCard>
        ))}
      </div>
    </section>
  );
}
