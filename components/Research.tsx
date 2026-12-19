"use client";

import React from "react";
import { ExternalLink } from "lucide-react";
import { profileData } from "@/data/profile";
import SectionHeader from "./SectionHeader";

export default function Research() {
  const { research } = profileData;

  return (
    <section id="research" className="section scroll-mt-24 px-5 md:px-6 max-w-[1080px] mx-auto">
      <SectionHeader
        number="02"
        label="RESEARCH"
        title={research.title}
      />

      {/* Key Metric + Summary */}
      <div className="grid grid-cols-1 md:grid-cols-[0.75fr_1.25fr] gap-4 md:gap-6 mb-5 pb-5 border-b border-border-subtle items-start">
        <div className="space-y-1.5">
          <div className="font-mono text-[32px] md:text-[44px] leading-none tracking-[-0.02em] font-semibold text-fg tabular-nums">
            {research.headlineMetric}
          </div>
          <p className="font-mono text-[12px] leading-[1.45] text-muted">
            {research.headlineLabel}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted pt-1">
            {research.period}
          </p>
          <p className="font-mono text-[12px] text-muted">
            {research.region}
          </p>
          <a
            href={research.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[12px] text-accent hover:text-accent-hover transition-colors pt-1"
          >
            <span>SatelliteGAN repository</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="max-w-[68ch] space-y-2.5">
          <p className="text-[15px] leading-[1.55] text-fg">
            {research.summary}
          </p>
          <p className="font-mono text-[12px] leading-[1.4] text-muted">
            {research.institution}
          </p>
        </div>
      </div>

      {/* Ablation Leaderboard Table */}
      <div className="mb-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <h3 className="font-sans text-fg">90-Day Rolling Benchmark (5-Gate Evaluation)</h3>
          <span className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted">
            Lower RMSE is better · Slope target 0.94–1.00
          </span>
        </div>

        <div className="w-full overflow-x-auto border border-border rounded-[4px] bg-surface">
          <table className="w-full min-w-[540px] text-left border-collapse font-mono text-[12px]">
            <thead>
              <tr className="bg-surface-2 border-b border-border text-muted text-[11px] uppercase tracking-[0.09em]">
                <th className="py-1.5 px-2.5 font-medium">Model</th>
                <th className="py-1.5 px-2.5 font-medium">Script</th>
                <th className="py-1.5 px-2.5 font-medium text-right">RMSE</th>
                <th className="py-1.5 px-2.5 font-medium text-right">Slope</th>
                <th className="py-1.5 px-2.5 font-medium text-right">Gates</th>
                <th className="py-1.5 px-2.5 font-medium text-right">PostGain</th>
              </tr>
            </thead>
            <tbody>
              {research.leaderboard.map((row) => (
                <tr
                  key={row.script}
                  className="border-b border-border-subtle last:border-b-0 text-fg"
                >
                  <td className="py-1.5 px-2.5 font-sans text-[13px] whitespace-nowrap">
                    <span className={row.script === "87" ? "font-semibold" : "font-normal"}>
                      {row.model}
                    </span>
                    {row.note && (
                      <span className="ml-2 font-mono text-[11px] text-muted">
                        ({row.note})
                      </span>
                    )}
                  </td>
                  <td className="py-1.5 px-2.5 text-muted tabular-nums">{row.script}</td>
                  <td className="py-1.5 px-2.5 text-right tabular-nums whitespace-nowrap">{row.rmse}</td>
                  <td className="py-1.5 px-2.5 text-right tabular-nums">{row.slope}</td>
                  <td className="py-1.5 px-2.5 text-right tabular-nums">{row.gates}</td>
                  <td className="py-1.5 px-2.5 text-right text-muted tabular-nums">{row.postGain}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Independent Argo Float Validation */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
          <h3 className="font-sans text-fg">In-Situ Argo Float Validation (37 Profiles)</h3>
          <span className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted">
            Jan–Feb 2026
          </span>
        </div>

        <p className="text-[13px] leading-[1.5] text-muted mb-2 max-w-[90ch]">
          {research.argoContext}
        </p>

        <div className="w-full overflow-x-auto border border-border rounded-[4px] bg-surface mb-1.5">
          <table className="w-full min-w-[480px] text-left border-collapse font-mono text-[12px]">
            <thead>
              <tr className="bg-surface-2 border-b border-border text-muted text-[11px] uppercase tracking-[0.09em]">
                <th className="py-1.5 px-2.5 font-medium">Model</th>
                <th className="py-1.5 px-2.5 font-medium text-right">RMSE</th>
                <th className="py-1.5 px-2.5 font-medium text-right">MAE</th>
                <th className="py-1.5 px-2.5 font-medium text-right">Pearson R</th>
                <th className="py-1.5 px-2.5 font-medium text-right">R²</th>
                <th className="py-1.5 px-2.5 font-medium text-right">Slope</th>
              </tr>
            </thead>
            <tbody>
              {research.argoValidation.map((row) => (
                <tr
                  key={row.model}
                  className="border-b border-border-subtle last:border-b-0 text-fg"
                >
                  <td className="py-1.5 px-2.5 font-sans text-[13px] whitespace-nowrap">{row.model}</td>
                  <td className="py-1.5 px-2.5 text-right tabular-nums whitespace-nowrap">{row.rmse}</td>
                  <td className="py-1.5 px-2.5 text-right tabular-nums whitespace-nowrap">{row.mae}</td>
                  <td className="py-1.5 px-2.5 text-right tabular-nums">{row.pearsonR}</td>
                  <td className="py-1.5 px-2.5 text-right tabular-nums">{row.r2}</td>
                  <td className="py-1.5 px-2.5 text-right tabular-nums">{row.slope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="font-mono text-[11px] leading-[1.45] text-muted max-w-[90ch]">
          {research.argoNote}
        </p>
      </div>
    </section>
  );
}
