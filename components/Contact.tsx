"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Copy, Check, Send, Globe } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./ui/Icons";
import { profileData } from "@/data/profile";
import MangaCard from "./ui/MangaCard";

interface ContactProps {
  onCopyEmail: () => void;
  hasCopied?: boolean;
}

export default function Contact({ onCopyEmail, hasCopied = false }: ContactProps) {
  const { links, location, timezone, availability } = profileData;

  return (
    <section id="contact" className="py-24 px-6 max-w-4xl mx-auto relative text-center">
      {/* Outlined Japanese Katakana SFX - Don (Final Scene Signoff) */}
      <div
        className="absolute right-12 top-20 font-display text-5xl font-black text-transparent select-none rotate-[14deg] opacity-25 pointer-events-none tracking-widest hidden md:block"
        style={{ WebkitTextStroke: "1px var(--ctp-sky)" }}
      >
        ドン!
      </div>

      {/* Chapter header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="font-mono text-xs uppercase tracking-widest text-ctp-mauve border-b border-ctp-overlay0/40 pb-2 mb-16 mx-auto w-52 flex items-center justify-center gap-2"
      >
        <Send className="w-3.5 h-3.5 text-ctp-pink" />
        <span>SCENE 06 // FINAL_SCENE</span>
      </motion.div>

      <MangaCard className="bg-ctp-crust/90 py-12 px-6 sm:px-12 flex flex-col items-center">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 bg-ctp-green/10 border border-ctp-green/30 rounded-full font-mono text-[10px] text-ctp-green uppercase tracking-widest shadow-sm">
          <span className="w-2 h-2 rounded-full bg-ctp-green animate-pulse" />
          <span>{availability}</span>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4 text-ctp-text">
          Let&apos;s Build Systems Together
        </h2>

        <p className="font-sans text-ctp-subtext0 text-base max-w-lg mb-8 leading-relaxed font-light">
          Whether you have an ambitious machine learning initiative, a spatiotemporal research problem, or a high-performance full-stack project, my inbox is always open.
        </p>

        {/* 1-Click Copy Email Box */}
        <div className="flex items-center justify-between gap-3 p-2 pl-4 mb-8 bg-ctp-mantle border border-ctp-surface1 rounded-full max-w-md w-full shadow-inner">
          <div className="flex items-center gap-2 text-xs font-mono text-ctp-text truncate">
            <Mail className="w-4 h-4 text-ctp-mauve shrink-0" />
            <span className="truncate">dhanushhyd25@gmail.com</span>
          </div>
          <button
            onClick={onCopyEmail}
            className="flex items-center gap-1.5 px-4 py-2 bg-ctp-blue hover:bg-ctp-sapphire text-ctp-crust rounded-full font-mono text-xs font-bold transition-all duration-200 cursor-pointer shadow-md shrink-0 active:scale-95"
            title="Copy email to clipboard"
          >
            {hasCopied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>COPIED!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>COPY</span>
              </>
            )}
          </button>
        </div>

        {/* Social Buttons */}
        <div className="flex justify-center gap-4 mb-10">
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 bg-ctp-mantle hover:bg-ctp-surface0 hover:text-ctp-blue border border-ctp-surface1 rounded-xl transition-all duration-200 text-ctp-text font-mono text-xs shadow-sm group"
          >
            <GithubIcon className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span>GitHub</span>
          </a>

          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 bg-ctp-mantle hover:bg-ctp-surface0 hover:text-ctp-blue border border-ctp-surface1 rounded-xl transition-all duration-200 text-ctp-text font-mono text-xs shadow-sm group"
          >
            <LinkedinIcon className="w-4 h-4 text-ctp-blue group-hover:scale-110 transition-transform" />
            <span>LinkedIn</span>
          </a>

          <a
            href={links.email}
            className="flex items-center gap-2 px-5 py-2.5 bg-ctp-mantle hover:bg-ctp-surface0 hover:text-ctp-peach border border-ctp-surface1 rounded-xl transition-all duration-200 text-ctp-text font-mono text-xs shadow-sm group"
          >
            <Mail className="w-4 h-4 text-ctp-peach group-hover:scale-110 transition-transform" />
            <span>Direct Email</span>
          </a>
        </div>

        {/* Timezone and Relocation Footer Note */}
        <div className="font-mono text-[10px] text-ctp-subtext0 mb-4 flex items-center justify-center gap-2">
          <Globe className="w-3.5 h-3.5 text-ctp-sky" />
          <span>BASED IN {location.toUpperCase()} ({timezone}) · OPEN TO RELOCATION & REMOTE</span>
        </div>

        {/* Monospace credit roll footer */}
        <div className="font-mono text-[9px] text-ctp-overlay1 uppercase tracking-widest pt-4 border-t border-ctp-surface1/40 w-full">
          DESIGNED & ENGINEERED BY DHANUSH GINKALA © 2026 // ALL RIGHTS RESERVED
        </div>
      </MangaCard>
    </section>
  );
}
