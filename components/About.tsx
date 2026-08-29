"use client";

import React from "react";
import { motion } from "framer-motion";
import { profileData } from "@/data/profile";
import MangaCard from "./ui/MangaCard";
import Badge from "./ui/Badge";
import { CertificationItem } from "@/types/portfolio";
import { User, Award, Target, ExternalLink } from "lucide-react";

interface AboutProps {
  onSelectCert?: (cert: CertificationItem) => void;
}

export default function About({ onSelectCert }: AboutProps) {
  const { education, certifications } = profileData;

  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto relative">
      {/* Outlined Japanese Katakana SFX - Baan (Flash Reveal) */}
      <div
        className="absolute right-12 top-20 font-display text-5xl font-black text-transparent select-none rotate-[10deg] opacity-25 pointer-events-none tracking-widest hidden md:block"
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
        className="font-mono text-xs uppercase tracking-widest text-ctp-mauve border-b border-ctp-overlay0/40 pb-2 mb-12 w-56 flex items-center gap-2"
      >
        <User className="w-3.5 h-3.5 text-ctp-pink" />
        <span>SCENE 02 // CHARACTER_PROFILE</span>
      </motion.div>

      {/* 3-Column Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {/* Column 1: Profile Loadout */}
        <MangaCard className="bg-ctp-crust/80 h-full flex flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between mb-6 pb-2 border-b border-ctp-overlay0/20">
              <h3 className="font-display text-sm font-bold text-ctp-blue uppercase tracking-wider">
                Profile Loadout
              </h3>
              <Badge variant="primary">SYSTEMS_SPEC</Badge>
            </div>

            <div className="space-y-4 font-mono text-xs text-ctp-subtext0">
              <div className="border-b border-ctp-overlay0/15 pb-3">
                <span className="text-ctp-pink font-semibold block uppercase mb-1">Focus Area</span>
                <span className="text-ctp-text">{education.focus[0]}</span>
              </div>
              <div className="border-b border-ctp-overlay0/15 pb-3">
                <span className="text-ctp-pink font-semibold block uppercase mb-1">Domain Pillar</span>
                <span className="text-ctp-text">{education.focus[1]}</span>
              </div>
              <div className="border-b border-ctp-overlay0/15 pb-3">
                <span className="text-ctp-pink font-semibold block uppercase mb-1">Core Arsenal</span>
                <span className="text-ctp-text">Python · PyTorch · TypeScript · React · C++</span>
              </div>
              <div className="border-b border-ctp-overlay0/15 pb-3">
                <span className="text-ctp-pink font-semibold block uppercase mb-1">Alma Mater</span>
                <span className="text-ctp-text">{education.institution}</span>
              </div>
              <div>
                <span className="text-ctp-pink font-semibold block uppercase mb-1">Degree Conferred</span>
                <span className="text-ctp-text">{education.degree}</span>
              </div>
            </div>
          </div>
        </MangaCard>

        {/* Column 2: Bio Narrative */}
        <MangaCard className="bg-ctp-surface0/40 h-full flex flex-col justify-between p-6">
          <div className="flex flex-col h-full justify-between">
            <div>
              <div className="flex items-center justify-between mb-6 pb-2 border-b border-ctp-overlay0/20">
                <h3 className="font-display text-sm font-bold text-ctp-blue uppercase tracking-wider">
                  Mission Brief
                </h3>
                <Badge variant="accent">BIO_LOG</Badge>
              </div>

              <div className="space-y-4 font-sans text-ctp-subtext0 text-sm leading-relaxed font-light">
                <p>
                  B.Tech CSE graduate from <strong>ICFAI Foundation for Higher Education (IFHE)</strong> with a deep technical focus on neural spatiotemporal modeling, computer vision, and reactive full-stack web architectures.
                </p>
                <p>
                  Specialized in developing Sea Surface Temperature forecasting pipelines at <strong>INCOIS</strong> utilizing ConvLSTM and Chronos foundation models, and crafting mathematical animation engines at <strong>Skillbanc</strong>.
                </p>
              </div>
            </div>

            <div className="border-t border-ctp-overlay0/20 pt-4 mt-6">
              <h4 className="font-mono text-[10px] uppercase tracking-wider text-ctp-peach mb-3 font-semibold flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5" />
                <span>{"// Active Objectives"}</span>
              </h4>
              <ul className="list-none space-y-2 font-mono text-[11px] text-ctp-subtext0">
                <li className="flex items-start gap-2">
                  <span className="text-ctp-blue">▶</span>
                  <span>Architect production spatiotemporal tensor models.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ctp-blue">▶</span>
                  <span>Develop cinematic, ultra-responsive web interfaces.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ctp-blue">▶</span>
                  <span>Lead open-source contributions in ML & mathematical simulation.</span>
                </li>
              </ul>
            </div>
          </div>
        </MangaCard>

        {/* Column 3: Certifications Arc */}
        <MangaCard className="bg-ctp-crust/80 h-full flex flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-ctp-overlay0/20">
              <h3 className="font-display text-sm font-bold text-ctp-blue uppercase tracking-wider flex items-center gap-1.5">
                <Award className="w-4 h-4 text-ctp-peach" />
                <span>Credentials Arc</span>
              </h3>
              <Badge variant="peach">{certifications.length} VERIFIED</Badge>
            </div>

            <p className="font-mono text-[10px] text-ctp-subtext0 mb-3">
              Click any credential below to verify document details:
            </p>

            {/* Custom styled scrollbar container */}
            <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-2 manga-scrollbar">
              {certifications.map((cert) => (
                <button
                  key={cert.id}
                  onClick={() => onSelectCert && onSelectCert(cert)}
                  className="w-full text-left border-l-2 border-ctp-overlay0/30 hover:border-ctp-blue bg-ctp-mantle/40 hover:bg-ctp-surface0/60 p-2.5 rounded-r-lg transition-all duration-200 cursor-pointer group block"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-sans text-xs text-ctp-text font-semibold leading-snug group-hover:text-ctp-blue transition-colors">
                      {cert.title}
                    </div>
                    <ExternalLink className="w-3 h-3 text-ctp-overlay1 group-hover:text-ctp-sky shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="font-mono text-[9px] text-ctp-subtext0 mt-1 flex items-center justify-between">
                    <span>{"// "}{cert.issuer}</span>
                    {cert.date && <span className="text-ctp-overlay0">{cert.date}</span>}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </MangaCard>
      </div>
    </section>
  );
}
