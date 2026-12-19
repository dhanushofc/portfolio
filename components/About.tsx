"use client";

import React from "react";
import { profileData } from "@/data/profile";
import SectionHeader from "./SectionHeader";
import { ExternalLink } from "lucide-react";

export default function About() {
  const { education, certifications } = profileData;

  return (
    <section id="about" className="section scroll-mt-24 px-5 md:px-6 max-w-[1080px] mx-auto">
      <SectionHeader
        number="01"
        label="PROFILE"
        title="Profile & Credentials"
      />

      {/* Top 2-column grid: Loadout + Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-5">
        {/* Education & Details */}
        <div className="bg-surface border border-border rounded-[4px] p-4 md:p-5">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted font-medium pb-2 mb-3 border-b border-border-subtle">
            Education & Focus
          </h3>

          <dl className="divide-y divide-border-subtle font-mono text-[13px]">
            <div className="pb-2 flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-muted">Degree</dt>
              <dd className="text-fg sm:text-right">{education.degree}</dd>
            </div>
            <div className="py-2 flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-muted">Alma Mater</dt>
              <dd className="text-fg sm:text-right">{education.institution}</dd>
            </div>
            <div className="py-2 flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-muted">CGPA</dt>
              <dd className="text-fg tabular-nums sm:text-right">{education.cgpa}</dd>
            </div>
            <div className="py-2 flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-muted">Duration</dt>
              <dd className="text-fg tabular-nums sm:text-right">{education.graduated}</dd>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-muted">Core Stack</dt>
              <dd className="text-fg sm:text-right">Python · PyTorch · TypeScript · React · C++</dd>
            </div>
          </dl>
        </div>

        {/* Summary & Active Objectives */}
        <div className="bg-surface border border-border rounded-[4px] p-4 md:p-5 flex flex-col justify-between gap-4">
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted font-medium pb-2 mb-3 border-b border-border-subtle">
              Summary
            </h3>
            <div className="space-y-2 text-[15px] leading-[1.55] text-fg max-w-[68ch]">
              <p>
                B.Tech CSE graduate from <strong>ICFAI Foundation for Higher Education (IFHE)</strong> focusing on deep learning, time-series forecasting, and model evaluation.
              </p>
              <p className="text-muted text-[14px] leading-[1.5]">
                Benchmarked Sea Surface Temperature forecasting models at INCOIS (ConvLSTM baseline vs. frozen Chronos-T5 and Granite-TTM-R2) and contributed Manim templates to Skillbanc.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-border-subtle">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted font-medium mb-2">
              Active Objectives
            </h4>
            <ul className="space-y-1 text-[13px] text-fg">
              <li>Ship spatiotemporal forecasting models that hold up under evaluation.</li>
              <li>Turn research results into systems other people can run and check.</li>
              <li>Maintain reproducible ML pipelines and open-source simulation tooling.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Credentials — full width, plain unclickable 2-col text list, no count, no scroll */}
      <div className="pt-2">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted font-medium pb-2 border-b border-border-subtle">
          CREDENTIALS
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
          {certifications.map((cert) => (
            <li
              key={cert.id}
              className="py-2 border-b border-border-subtle leading-[1.45]"
            >
              <span className="text-[14px] text-fg">{cert.title}</span>
              <span className="text-muted mx-1.5" aria-hidden="true">·</span>
              <span className="font-mono text-[13px] text-muted">{cert.issuer}</span>
              {cert.date && (
                <>
                  <span className="text-muted mx-1.5" aria-hidden="true">·</span>
                  <span className="font-mono text-[13px] text-muted tabular-nums">
                    {cert.date}
                  </span>
                </>
              )}
              {cert.evidenceUrl && cert.evidenceLabel && (
                <>
                  <span className="text-muted mx-1.5" aria-hidden="true">·</span>
                  <a
                    href={cert.evidenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[12px] text-accent hover:text-accent-hover transition-colors whitespace-nowrap"
                  >
                    <span>{cert.evidenceLabel}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
