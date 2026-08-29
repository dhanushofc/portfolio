"use client";

import React from "react";
import Modal from "../ui/Modal";
import { profileData } from "@/data/profile";
import { Printer, Mail, ExternalLink, Briefcase, GraduationCap, Award, Cpu } from "lucide-react";
import Badge from "../ui/Badge";

interface ExecutiveSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ExecutiveSummaryModal({ isOpen, onClose }: ExecutiveSummaryModalProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="EXECUTIVE TECHNICAL DOSSIER // 1-PAGE SUMMARY"
      subtitle="RECRUITER_QUICK_DECK"
    >
      <div className="space-y-6 text-ctp-text font-sans">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-ctp-mantle rounded-xl border border-ctp-surface1/60 print:hidden">
          <span className="font-mono text-xs text-ctp-subtext0">
            Condensed high-density technical summary for hiring teams & engineering managers.
          </span>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-ctp-blue hover:bg-ctp-sapphire text-ctp-crust rounded-lg font-mono text-xs font-bold transition-all cursor-pointer shadow-sm ml-auto"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save PDF</span>
          </button>
        </div>

        {/* Executive Header */}
        <div className="border-b border-ctp-surface1 pb-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-ctp-text">
                {profileData.name}
              </h1>
              <p className="font-mono text-sm text-ctp-blue font-semibold mt-1">
                {profileData.roleLine}
              </p>
              <p className="text-xs text-ctp-subtext0 mt-2 max-w-xl leading-relaxed">
                {profileData.bio}
              </p>
            </div>

            <div className="space-y-1.5 font-mono text-xs text-ctp-subtext0 shrink-0">
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-ctp-peach" />
                <span className="text-ctp-text">dhanushhyd25@gmail.com</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-ctp-sky">Location:</span>
                <span>{profileData.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-ctp-green">Status:</span>
                <span className="font-semibold text-ctp-green">{profileData.availability}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column High Density Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Column 1: Experience & Education */}
          <div className="space-y-5">
            {/* Experience */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-ctp-mauve font-bold flex items-center gap-1.5 mb-3 border-b border-ctp-surface1 pb-1">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Experience & Research</span>
              </h3>
              <div className="space-y-3">
                {profileData.experience.map((exp, idx) => (
                  <div key={idx} className="bg-ctp-mantle/60 p-3 rounded-lg border border-ctp-surface1/40">
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-bold text-xs text-ctp-text">{exp.role}</div>
                      <span className="font-mono text-[10px] text-ctp-pink">{exp.duration}</span>
                    </div>
                    <div className="font-mono text-[10px] text-ctp-blue mb-1.5">@{exp.company}</div>
                    <ul className="list-disc list-inside text-[11px] text-ctp-subtext0 space-y-1">
                      {exp.description.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-ctp-mauve font-bold flex items-center gap-1.5 mb-3 border-b border-ctp-surface1 pb-1">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Education</span>
              </h3>
              <div className="bg-ctp-mantle/60 p-3 rounded-lg border border-ctp-surface1/40 font-mono text-xs">
                <div className="font-bold text-ctp-text">{profileData.education.degree}</div>
                <div className="text-ctp-subtext0 text-[11px] mt-0.5">{profileData.education.institution}</div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {profileData.education.focus.map((f, i) => (
                    <Badge key={i} variant="primary" size="sm">
                      {f}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Key Projects & System Loadout */}
          <div className="space-y-5">
            {/* Key Repositories */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-ctp-mauve font-bold flex items-center gap-1.5 mb-3 border-b border-ctp-surface1 pb-1">
                <Award className="w-3.5 h-3.5" />
                <span>Key Repositories & Systems</span>
              </h3>
              <div className="space-y-2.5">
                {profileData.projects.slice(0, 4).map((p, idx) => (
                  <div key={idx} className="bg-ctp-mantle/60 p-2.5 rounded-lg border border-ctp-surface1/40">
                    <div className="flex items-center justify-between gap-2">
                      <div className="font-bold text-xs text-ctp-text">{p.title}</div>
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ctp-mauve hover:text-ctp-pink text-[10px] font-mono flex items-center gap-0.5"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                    <p className="text-[11px] text-ctp-subtext0 mt-1 leading-snug">{p.description}</p>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {p.tech.slice(0, 4).map((t, i) => (
                        <span key={i} className="text-[9px] font-mono px-1.5 py-0.2 bg-ctp-crust rounded text-ctp-sky">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-ctp-mauve font-bold flex items-center gap-1.5 mb-3 border-b border-ctp-surface1 pb-1">
                <Cpu className="w-3.5 h-3.5" />
                <span>Technical Arsenal</span>
              </h3>
              <div className="space-y-1.5 bg-ctp-mantle/60 p-3 rounded-lg border border-ctp-surface1/40 font-mono text-[11px]">
                {profileData.techStack.map((grp, i) => (
                  <div key={i}>
                    <span className="text-ctp-peach font-bold">{grp.category}:</span>{" "}
                    <span className="text-ctp-subtext0">{grp.skills.join(", ")}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
