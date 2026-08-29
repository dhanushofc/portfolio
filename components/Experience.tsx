"use client";

import React from "react";
import { motion } from "framer-motion";
import { profileData } from "@/data/profile";
import MangaCard from "./ui/MangaCard";
import Badge from "./ui/Badge";
import { Briefcase, ExternalLink, Sparkles } from "lucide-react";

export default function Experience() {
  const { experience } = profileData;

  return (
    <section id="experience" className="py-24 px-6 max-w-5xl mx-auto relative">
      {/* Chapter header */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="font-mono text-xs uppercase tracking-widest text-ctp-mauve border-b border-ctp-overlay0/40 pb-2 mb-16 w-56 flex items-center gap-2"
      >
        <Briefcase className="w-3.5 h-3.5 text-ctp-pink" />
        <span>SCENE 03 // EXPERIENCE_ARC</span>
      </motion.div>

      {/* Story Arc Timeline Grid */}
      <div className="relative border-l-2 border-ctp-overlay0/30 ml-4 md:ml-36 space-y-12">
        {experience.map((exp, index) => (
          <div key={index} className="relative pl-8 md:pl-12 group">
            {/* Timeline node */}
            <div className="absolute -left-[9px] top-2 w-4 h-4 bg-ctp-base border-2 border-ctp-blue rounded-full group-hover:bg-ctp-mauve group-hover:border-ctp-mauve transition-all duration-200 z-10 shadow-[0_0_10px_rgba(137,180,250,0.4)]" />

            {/* Time label on the left (visible on md screens) */}
            <div className="absolute left-[-150px] top-1.5 hidden md:block w-32 text-right font-mono text-xs text-ctp-pink font-semibold">
              {exp.duration}
            </div>

            {/* Content card */}
            <MangaCard className="bg-ctp-mantle/90 p-6 sm:p-8">
              {/* Mobile Time label */}
              <span className="md:hidden font-mono text-xs text-ctp-pink block mb-2 font-semibold">
                {exp.duration}
              </span>

              <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-ctp-text">
                    {exp.role}
                  </h3>
                  <p className="font-mono text-xs sm:text-sm text-ctp-blue font-medium mt-0.5">
                    @{exp.company}
                  </p>
                </div>

                {exp.impactMetric && (
                  <Badge variant="peach" size="sm" className="hidden sm:inline-flex">
                    <Sparkles className="w-3 h-3" />
                    <span>{exp.impactMetric}</span>
                  </Badge>
                )}
              </div>

              {/* Descriptions */}
              <ul className="list-none space-y-2.5 my-5 text-sm text-ctp-subtext0 font-light leading-relaxed">
                {exp.description.map((desc, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-ctp-mauve mt-1.5 block w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Tags & Links Footer */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-ctp-surface1/60">
                {exp.tech && (
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tech.map((t, i) => (
                      <span
                        key={i}
                        className="font-mono text-[10px] px-2 py-0.5 bg-ctp-crust text-ctp-sky rounded border border-ctp-surface1"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                {exp.link && (
                  <a
                    href={exp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ctp-mauve hover:text-ctp-pink transition-colors duration-200 uppercase tracking-wider font-semibold ml-auto"
                  >
                    <span>{"// View Upstream Artifact"}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </MangaCard>
          </div>
        ))}
      </div>
    </section>
  );
}
