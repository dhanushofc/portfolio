"use client";

import React, { useState, useMemo } from "react";
import { profileData } from "@/data/profile";
import { GithubIcon } from "./ui/Icons";
import SSTVisualizer from "./interactive/SSTVisualizer";
import ManimVisualizer from "./interactive/ManimVisualizer";
import SectionHeader from "./SectionHeader";
import { ProjectCategory, ProjectItem } from "@/types/portfolio";
import { ExternalLink, Play } from "lucide-react";

const categoryFilters: { key: ProjectCategory; label: string }[] = [
  { key: "all", label: "ALL" },
  { key: "agents", label: "AGENTS & AUTOMATION" },
  { key: "ml-cv", label: "DEEP LEARNING & CV" },
  { key: "forecasting", label: "TIME-SERIES & RISK" },
  { key: "fullstack", label: "FULL-STACK SYSTEMS" },
];

const categoryLabels: Record<ProjectCategory, string> = {
  all: "All",
  agents: "Agents",
  "ml-cv": "Deep Learning & CV",
  forecasting: "Time-Series & Risk",
  fullstack: "Full-Stack",
};

function ProjectCard({
  proj,
  className = "",
}: {
  proj: ProjectItem;
  className?: string;
}) {
  return (
    <article
      className={`bg-surface border border-border rounded-[4px] p-4 flex flex-col justify-between ${className}`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted">
            {categoryLabels[proj.category]} · {proj.subtitle}
          </span>
        </div>

        <h3 className="font-sans text-fg mb-1.5">{proj.title}</h3>

        <p className="text-[14px] leading-[1.5] text-fg max-w-[68ch] mb-2.5">
          {proj.description}
        </p>

        {proj.architectureSummary && (
          <div className="px-2.5 py-1.5 mb-2.5 bg-surface-2 border-l-2 border-border rounded-r-[4px] font-mono text-[11px] text-muted leading-[1.4]">
            {proj.architectureSummary}
          </div>
        )}

        {proj.metrics && proj.metrics.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-2.5">
            {proj.metrics.map((metric, i) => (
              <span key={i} className="tag-neutral">
                {metric}
              </span>
            ))}
          </div>
        )}

        {proj.id === "satellite-gan" && <SSTVisualizer />}
        {proj.id === "manim-animation-engine" && (
          <div className="self-start">
            <ManimVisualizer />
          </div>
        )}
      </div>

      <div>
        <div className="flex flex-wrap gap-1.5 mb-2.5 pt-2.5 border-t border-border-subtle">
          {proj.tech.map((t, i) => (
            <span key={i} className="tag-neutral">
              {t}
            </span>
          ))}
        </div>

        {(proj.link || proj.demoUrl || proj.demoVideoUrl) && (
          <div className="flex flex-wrap items-center gap-4 font-mono text-[12px]">
            {proj.link && (
              <a
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-accent hover:text-accent-hover transition-colors font-medium"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>Repository</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}

            {proj.demoUrl && (
              <a
                href={proj.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-accent hover:text-accent-hover transition-colors font-medium"
              >
                <span>Live Preview</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}

            {proj.demoVideoUrl && (
              <a
                href={proj.demoVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-muted hover:text-accent transition-colors"
              >
                <Play className="w-3 h-3" />
                <span>Demo video</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const { projects } = profileData;

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  // On "all", pair SatelliteGAN (1.2fr) with stacked Hermes + WiFi IoT Car (0.8fr),
  // leaving 6 remaining projects in 3 balanced 2-column rows.
  const satellite = filteredProjects.find((p) => p.id === "satellite-gan");
  const hermes = filteredProjects.find((p) => p.id === "hermes-agent");
  const wifiCar = filteredProjects.find((p) => p.id === "wifi-iot-car");
  const useFeaturedLayout =
    activeCategory === "all" && Boolean(satellite && hermes && wifiCar);

  const restProjects = useFeaturedLayout
    ? filteredProjects.filter(
        (p) => p.id !== "satellite-gan" && p.id !== "hermes-agent" && p.id !== "wifi-iot-car"
      )
    : filteredProjects;

  return (
    <section id="projects" className="section scroll-mt-24 px-5 md:px-6 max-w-[1080px] mx-auto">
      <SectionHeader
        number="04"
        label="PROJECTS"
        title="Projects"
      />

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {categoryFilters.map((tab) => {
          const isActive = activeCategory === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveCategory(tab.key)}
              className={`font-mono text-[12px] tracking-[0.01em] px-2.5 py-1.5 rounded-[4px] border transition-colors cursor-pointer ${
                isActive
                  ? "bg-accent-subtle text-accent border-border font-medium"
                  : "bg-surface-2 text-muted border-border-subtle hover:text-fg"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Top unequal 60/40 feature cluster */}
      {useFeaturedLayout && satellite && hermes && wifiCar && (
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-4 md:gap-6 mb-4 md:mb-6 items-start">
          <ProjectCard proj={satellite} className="h-full" />
          <div className="flex flex-col gap-4 md:gap-6">
            <ProjectCard proj={hermes} />
            <ProjectCard proj={wifiCar} />
          </div>
        </div>
      )}

      {/* Remaining projects — no empty cell in any filter state */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-stretch">
        {restProjects.map((proj, index) => {
          const isOddLast =
            restProjects.length % 2 === 1 && index === restProjects.length - 1;
          return (
            <ProjectCard
              key={proj.id}
              proj={proj}
              className={isOddLast ? "md:col-span-2" : "h-full"}
            />
          );
        })}
      </div>
    </section>
  );
}
