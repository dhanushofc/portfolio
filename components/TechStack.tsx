"use client";

import React from "react";
import { profileData } from "@/data/profile";
import SectionHeader from "./SectionHeader";

export default function TechStack() {
  const { techStack, alsoWorkedWith } = profileData;

  return (
    <section id="techstack" className="section scroll-mt-24 px-5 md:px-6 max-w-[1080px] mx-auto">
      <SectionHeader
        number="05"
        label="STACK"
        title="Technical Stack"
      />

      <div className="divide-y divide-border-subtle border-t border-b border-border-subtle">
        {techStack.map((group) => (
          <div
            key={group.category}
            className="py-3 grid grid-cols-1 md:grid-cols-[180px_1fr] gap-2 md:gap-6 items-baseline"
          >
            <h3 className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted font-medium">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <span key={skill} className="tag-neutral">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-3 text-[13px] leading-[1.5] text-muted max-w-[90ch]">
        Also worked with: {alsoWorkedWith.join(", ")}.
      </p>
    </section>
  );
}
