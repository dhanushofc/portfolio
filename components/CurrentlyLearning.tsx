"use client";

import React from "react";
import { profileData } from "@/data/profile";
import { ExternalLink } from "lucide-react";

export default function CurrentlyLearning() {
  const { currentlyLearning } = profileData;

  return (
    <section id="upgrades" className="scroll-mt-24 px-5 md:px-6 max-w-[1080px] mx-auto py-6 md:py-7">
      <div className="w-full h-px bg-border-subtle mb-2.5" />
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <p className="font-mono text-[11px] leading-[1.4] tracking-[0.09em] uppercase text-muted">
          06 — CURRENT_BUILD
        </p>
      </div>

      <div className="divide-y divide-border-subtle border-t border-b border-border-subtle">
        {currentlyLearning.slice(0, 3).map((module, index) => (
          <div
            key={index}
            className="py-2.5 flex flex-col md:flex-row md:items-center justify-between gap-2"
          >
            <div className="min-w-0 flex flex-col md:flex-row md:items-baseline gap-1 md:gap-3">
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[14px] font-semibold text-fg">
                  {module.title}
                </span>
                <span className="tag-neutral">
                  {module.status}
                </span>
              </div>
              <p className="font-mono text-[11px] leading-[1.4] text-muted max-w-[90ch]">
                {module.evidence}
              </p>
            </div>

            {module.link && (
              <a
                href={module.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[12px] text-accent hover:text-accent-hover transition-colors shrink-0"
              >
                <span>View</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
