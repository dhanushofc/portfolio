"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Terminal, Sparkles, FileDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./ui/Icons";
import { profileData } from "@/data/profile";

interface HeroProps {
  onOpenTerminal?: () => void;
}

export default function Hero({ onOpenTerminal }: HeroProps) {
  const { name, roleLine, tagline, links, availability, location, timezone } = profileData;

  return (
    <section
      id="intro"
      className="relative min-h-[90vh] flex flex-col justify-center items-center px-6 pt-24 pb-16 overflow-hidden"
    >
      {/* Background ambient auric glow - slow pulse */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] rounded-full bg-ctp-mauve/12 blur-[120px] animate-glow-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-ctp-blue/10 blur-[100px] animate-glow-pulse pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-4xl w-full text-center z-10 flex flex-col items-center">
        {/* Monospace Scene Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-mono text-xs uppercase tracking-widest text-ctp-mauve border-b border-ctp-overlay0/40 pb-2 mb-8 w-48 text-center flex items-center justify-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5 text-ctp-pink" />
          <span>SCENE 01 // INTRO_SEQ</span>
        </motion.div>

        {/* Manga-inspired Name Panel Frame */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.7, ease: "easeOut" }}
          className="relative px-8 sm:px-12 py-5 sm:py-6 mb-8 manga-border bg-ctp-crust/50 rounded-2xl skew-x-[-1.5deg] shadow-[6px_6px_0px_var(--ctp-overlay0)]"
        >
          {/* Outlined Japanese Katakana SFX - Gogogo (Rumble) */}
          <div
            className="absolute -top-10 -right-8 font-display text-5xl sm:text-6xl font-black text-transparent select-none rotate-[15deg] opacity-25 pointer-events-none tracking-widest hidden sm:block"
            style={{ WebkitTextStroke: "1px var(--ctp-sky)" }}
          >
            ゴゴゴ...
          </div>
          <div className="absolute inset-0 bg-halftone opacity-10 rounded-2xl pointer-events-none" />
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-ctp-text">
            {name}
          </h1>
        </motion.div>

        {/* Subtitle / Role Line */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22, duration: 0.6, ease: "easeOut" }}
          className="font-mono text-xs sm:text-sm md:text-base text-ctp-blue font-semibold mb-5 tracking-wider uppercase"
        >
          {roleLine}
        </motion.p>

        {/* Seeking Opportunities Status Beacon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-8 bg-ctp-green/10 border border-ctp-green/30 rounded-full font-mono text-[10px] text-ctp-green uppercase tracking-widest shadow-sm select-none"
        >
          <span className="w-2 h-2 rounded-full bg-ctp-green animate-pulse" />
          <span>{availability}</span>
          <span className="text-ctp-overlay0 hidden sm:inline">|</span>
          <span className="text-ctp-subtext0 hidden sm:inline">{location} ({timezone})</span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, duration: 0.6, ease: "easeOut" }}
          className="font-sans text-base sm:text-lg md:text-xl text-ctp-subtext0 max-w-2xl mb-12 leading-relaxed font-light"
        >
          {tagline}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6, ease: "easeOut" }}
          className="flex flex-wrap justify-center gap-3.5 mb-16"
        >
          <a
            href="#projects"
            className="flex items-center gap-2 px-6 py-3 font-display font-semibold bg-gradient-to-r from-ctp-blue to-ctp-mauve text-ctp-crust rounded-full hover:shadow-lg hover:shadow-ctp-blue/30 hover:-translate-y-0.5 transition-all duration-200"
          >
            <span>Explore Projects</span>
            <ArrowDown className="w-4 h-4" />
          </a>

          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 font-display font-medium bg-ctp-surface0 text-ctp-text border border-ctp-surface1/60 rounded-full hover:border-ctp-mauve/60 hover:shadow-lg hover:shadow-ctp-mauve/10 hover:-translate-y-0.5 transition-all duration-200"
          >
            <GithubIcon className="w-4 h-4 text-ctp-mauve" />
            <span>GitHub</span>
          </a>

          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 font-display font-medium bg-ctp-surface0 text-ctp-text border border-ctp-surface1/60 rounded-full hover:border-ctp-mauve/60 hover:shadow-lg hover:shadow-ctp-mauve/10 hover:-translate-y-0.5 transition-all duration-200"
          >
            <LinkedinIcon className="w-4 h-4 text-ctp-blue" />
            <span>LinkedIn</span>
          </a>

          {links.resume && (
            <a
              href={links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 font-display font-medium bg-ctp-surface0 text-ctp-text border border-ctp-surface1/60 rounded-full hover:border-ctp-sky/60 hover:shadow-lg hover:shadow-ctp-sky/10 hover:-translate-y-0.5 transition-all duration-200"
            >
              <FileDown className="w-4 h-4 text-ctp-sky" />
              <span>Resume</span>
            </a>
          )}

          {onOpenTerminal && (
            <button
              onClick={onOpenTerminal}
              className="hidden sm:flex items-center gap-2 px-5 py-3 font-display font-medium bg-ctp-surface0/90 text-ctp-green border border-ctp-green/40 rounded-full hover:bg-ctp-surface1 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              <Terminal className="w-4 h-4" />
              <span>Terminal CLI</span>
            </button>
          )}
        </motion.div>
      </div>

      {/* Scroll Down Hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-ctp-subtext0 select-none"
      >
        <span>SCROLL DOWN</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-ctp-mauve" />
        </motion.div>
      </motion.div>
    </section>
  );
}
