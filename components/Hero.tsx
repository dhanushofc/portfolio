"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, Terminal, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./ui/Icons";
import { profileData } from "@/data/profile";

interface HeroProps {
  onOpenTerminal?: () => void;
}

export default function Hero({ onOpenTerminal }: HeroProps) {
  const { name, roleLine, tagline, links, availability, timezone } = profileData;

  return (
    <section
      id="intro"
      className="relative flex flex-col justify-center items-center px-5 md:px-6 pt-20 md:pt-24 pb-10 md:pb-12 min-h-[58vh] max-w-[1080px] mx-auto"
    >
      <div className="max-w-3xl w-full text-center flex flex-col items-center">
        {/* Mono label */}
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="section-label mb-6"
        >
          AI/ML ENGINEER
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.5, ease: "easeOut" }}
          className="font-sans text-fg mb-4"
        >
          {name}
        </motion.h1>

        {/* Role Line */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.45, ease: "easeOut" }}
          className="font-mono text-[13px] text-muted uppercase tracking-[0.06em] mb-6"
        >
          {roleLine}
        </motion.p>

        {/* Availability Pill — ONLY element using --status-open / --status-open-subtle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.4, ease: "easeOut" }}
          className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-3 py-1.5 mb-8 bg-status-open-subtle text-status-open rounded-[4px] font-mono text-[11px] uppercase tracking-[0.09em] select-none"
        >
          <span className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-status-open shrink-0" />
            <span>{availability}</span>
          </span>
          <span className="hidden sm:inline" aria-hidden="true">·</span>
          <span className="normal-case tracking-normal text-[12px]">
            Hyderabad or remote · {timezone}
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.26, duration: 0.45, ease: "easeOut" }}
          className="font-sans text-[16px] text-muted max-w-[60ch] mb-8 leading-[1.6]"
        >
          {tagline}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32, duration: 0.45, ease: "easeOut" }}
          className="flex flex-wrap justify-center gap-3"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[12px] font-medium uppercase tracking-[0.06em] bg-accent hover:bg-accent-hover text-on-accent rounded-[4px] transition-colors"
          >
            <span>Explore Projects</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>

          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[12px] font-medium bg-surface hover:bg-surface-2 text-fg border border-border rounded-[4px] transition-colors"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>

          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[12px] font-medium bg-surface hover:bg-surface-2 text-fg border border-border rounded-[4px] transition-colors"
          >
            <LinkedinIcon className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>

          {links.resume && (
            <Link
              href={links.resume}
              className="inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[12px] font-medium bg-surface hover:bg-surface-2 text-fg border border-border rounded-[4px] transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </Link>
          )}

          {onOpenTerminal && (
            <button
              onClick={onOpenTerminal}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 font-mono text-[12px] font-medium bg-surface hover:bg-surface-2 text-fg border border-border rounded-[4px] transition-colors cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Terminal</span>
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
