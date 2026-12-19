"use client";

import React from "react";
import { profileData } from "@/data/profile";
import SectionHeader from "./SectionHeader";
import { ExternalLink } from "lucide-react";

export default function Experience() {
  const { experience } = profileData;

  return (
    <section id="experience" className="section scroll-mt-24 px-5 md:px-6 max-w-[1080px] mx-auto">
      <SectionHeader
        number="03"
        label="EXPERIENCE"
        title="Experience"
      />

      <div className="divide-y divide-border-subtle border-t border-b border-border-subtle">
        {experience.map((exp, index) => (
          <article
            key={index}
            className="py-4 grid grid-cols-1 md:grid-cols-[180px_1fr] gap-2 md:gap-6 items-start"
          >
            {/* Date column — mono, muted, 13px, no wrap */}
            <div className="font-mono text-[13px] text-muted tabular-nums whitespace-nowrap md:pt-0.5">
              {exp.duration}
            </div>

            <div className="min-w-0">
              {exp.arc && (
                <span className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted block mb-0.5">
                  {exp.arc}
                </span>
              )}
              <h3 className="font-sans text-fg">{exp.role}</h3>
              <p className="font-mono text-[13px] text-muted mt-0.5">{exp.company}</p>

              <ul className="mt-2.5 space-y-1.5 text-[14px] leading-[1.55] text-fg max-w-[68ch] list-disc pl-5">
                {exp.description.map((desc, i) => (
                  <li key={i}>{desc}</li>
                ))}
              </ul>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                {exp.tech && (
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tech.map((t, i) => (
                      <span key={i} className="tag-neutral">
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
                    className="inline-flex items-center gap-1.5 font-mono text-[12px] text-accent hover:text-accent-hover transition-colors"
                  >
                    <span>View repository</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
