"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profileData } from "@/data/profile";
import MangaCard from "./ui/MangaCard";
import Badge from "./ui/Badge";
import { GithubIcon } from "./ui/Icons";
import SSTVisualizer from "./interactive/SSTVisualizer";
import ManimVisualizer from "./interactive/ManimVisualizer";
import { ProjectCategory } from "@/types/portfolio";
import { Code2, ExternalLink, Sparkles, Filter } from "lucide-react";

const categoryFilters: { key: ProjectCategory; label: string }[] = [
  { key: "all", label: "ALL DOSSIERS" },
  { key: "ml-cv", label: "DEEP LEARNING & CV" },
  { key: "forecasting", label: "TIME-SERIES & RISK" },
  { key: "fullstack", label: "FULL-STACK SYSTEMS" },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const { projects } = profileData;

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto relative">
      {/* Outlined Japanese Katakana SFX - Baan (Dramatic Impact) */}
      <div
        className="absolute right-12 top-20 font-display text-5xl font-black text-transparent select-none rotate-[-12deg] opacity-25 pointer-events-none tracking-widest hidden md:block"
        style={{ WebkitTextStroke: "1px var(--ctp-sky)" }}
      >
        バーン!
      </div>

      {/* Chapter header */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="font-mono text-xs uppercase tracking-widest text-ctp-mauve border-b border-ctp-overlay0/40 pb-2 mb-8 w-56 flex items-center gap-2"
      >
        <Code2 className="w-3.5 h-3.5 text-ctp-pink" />
        <span>SCENE 04 // FEATURED_PROJECTS</span>
      </motion.div>

      {/* Filter Tabs HUD */}
      <div className="flex flex-wrap items-center gap-2 mb-12">
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-ctp-subtext0 mr-2 uppercase tracking-wider hidden sm:flex">
          <Filter className="w-3.5 h-3.5 text-ctp-sky" />
          <span>FILTER:</span>
        </div>
        {categoryFilters.map((tab) => {
          const isActive = activeCategory === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveCategory(tab.key)}
              className={`font-mono text-xs px-3.5 py-1.5 rounded-full border transition-all cursor-pointer ${
                isActive
                  ? "bg-ctp-blue text-ctp-crust border-ctp-blue font-bold shadow-md shadow-ctp-blue/20"
                  : "bg-ctp-surface0/60 hover:bg-ctp-surface1 text-ctp-subtext0 hover:text-ctp-text border-ctp-surface1/60"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Grid of Projects */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((proj) => (
            <motion.div
              layout
              key={proj.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <MangaCard className="bg-ctp-mantle/90 flex flex-col h-full justify-between p-6 sm:p-8">
                <div>
                  {/* Manga Panel Top Header */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[10px] uppercase text-ctp-pink font-semibold tracking-wider">
                      {proj.subtitle}
                    </span>
                    {proj.featured && (
                      <Badge variant="peach" size="sm">
                        <Sparkles className="w-3 h-3" />
                        <span>FEATURED</span>
                      </Badge>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-2xl font-bold text-ctp-text mb-3 leading-snug">
                    {proj.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-sm text-ctp-subtext0 mb-4 leading-relaxed font-light">
                    {proj.description}
                  </p>

                  {/* Architecture Summary Callout */}
                  {proj.architectureSummary && (
                    <div className="p-3 mb-5 bg-ctp-crust/80 border-l-2 border-ctp-mauve rounded-r-lg font-mono text-[11px] text-ctp-subtext1 leading-normal">
                      <span className="text-ctp-mauve font-bold block mb-0.5">{"// ARCHITECTURE:"}</span>
                      {proj.architectureSummary}
                    </div>
                  )}

                  {/* Metrics Badges */}
                  {proj.metrics && proj.metrics.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {proj.metrics.map((metric, i) => (
                        <Badge key={i} variant="primary" size="sm">
                          {metric}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Interactive Domain Visualizer Demos */}
                  {proj.id === "satellite-gan" && <SSTVisualizer />}
                  {proj.id === "manim-animation-engine" && <ManimVisualizer />}
                </div>

                <div>
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6 pt-4 border-t border-ctp-surface1/60">
                    {proj.tech.map((t, i) => (
                      <span
                        key={i}
                        className="font-mono text-[10px] px-2 py-0.5 bg-ctp-crust text-ctp-blue rounded border border-ctp-overlay0/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4 font-mono text-xs">
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-ctp-mauve hover:text-ctp-pink transition-colors duration-200 uppercase font-semibold group"
                    >
                      <GithubIcon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      <span>Repository</span>
                      <ExternalLink className="w-3.5 h-3.5 ml-0.5 opacity-70" />
                    </a>

                    {proj.demoUrl && (
                      <a
                        href={proj.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-ctp-blue hover:text-ctp-sky transition-colors duration-200 uppercase font-semibold"
                      >
                        <span>Live Preview</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </MangaCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
