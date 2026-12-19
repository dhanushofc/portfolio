import React from "react";
import { profileData } from "@/data/profile";

export default function ExecutiveDossier() {
  const { name, roleLine, location, education, experience, projects, techStack, links } = profileData;

  return (
    <article className="text-fg font-sans space-y-5 print:space-y-3 text-[14px] print:text-[10.5pt] leading-[1.45]">
      {/* Header */}
      <header className="border-b border-border pb-4 print:pb-3">
        <h1 className="text-[28px] md:text-[32px] print:text-[20pt] font-semibold tracking-[-0.02em] leading-tight text-fg">
          {name}
        </h1>
        <p className="font-mono text-[13px] print:text-[9pt] text-muted mt-1">
          {roleLine}
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[12px] print:text-[8.5pt] text-muted mt-2.5">
          <a href={links.email} className="text-accent hover:text-accent-hover">
            dhanush4edu@gmail.com
          </a>
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-hover">
            github.com/dhanushofc
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-hover">
            linkedin.com/in/dhanush-ginkala
          </a>
          <span>{location}</span>
        </div>
      </header>

      {/* 01 Education */}
      <section>
        <h2 className="font-mono text-[11px] print:text-[8.5pt] uppercase tracking-[0.09em] text-muted font-medium border-b border-border-subtle pb-1 mb-2">
          01 — Education
        </h2>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="font-semibold text-fg">
            {education.degree} · <span className="font-normal text-muted">{education.institution}</span>
          </div>
          <div className="font-mono text-[12px] print:text-[9pt] text-muted tabular-nums">
            {education.graduated} · CGPA {education.cgpa}
          </div>
        </div>
      </section>

      {/* 02 Experience */}
      <section>
        <h2 className="font-mono text-[11px] print:text-[8.5pt] uppercase tracking-[0.09em] text-muted font-medium border-b border-border-subtle pb-1 mb-2.5">
          02 — Experience
        </h2>
        <div className="space-y-3 print:space-y-2.5">
          {experience.map((exp, idx) => (
            <div key={idx} className="dossier-role">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[15px] print:text-[10.5pt] font-semibold text-fg">
                  {exp.role} <span className="font-normal text-muted">— {exp.company}</span>
                </h3>
                <span className="font-mono text-[12px] print:text-[9pt] text-muted tabular-nums shrink-0">
                  {exp.duration}
                </span>
              </div>
              <ul className="list-disc pl-4 mt-1 space-y-1 text-[13.5px] print:text-[9.5pt] text-fg">
                {exp.description.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 03 Selected Research Metric */}
      <section className="dossier-role">
        <h2 className="font-mono text-[11px] print:text-[8.5pt] uppercase tracking-[0.09em] text-muted font-medium border-b border-border-subtle pb-1 mb-2">
          03 — Key Research Result (INCOIS)
        </h2>
        <p className="text-[13.5px] print:text-[9.5pt] text-fg">
          7-day Arabian Sea SST forecasting (60×48 grid, 90-day rolling evaluation):{" "}
          <strong>Granite-TTM-R2 + PostGain</strong> reached{" "}
          <span className="font-mono tabular-nums">0.1196 °C RMSE</span> at slope{" "}
          <span className="font-mono tabular-nums">0.9436</span> (5/5 gates passed), beating the trained{" "}
          <strong>ConvLSTM baseline</strong> at <span className="font-mono tabular-nums">0.1417 °C RMSE</span>.
          Validated against 37 in-situ Argo float profiles (ConvLSTM <span className="font-mono tabular-nums">0.324 °C</span>,
          Granite <span className="font-mono tabular-nums">0.394 °C</span>, Chronos <span className="font-mono tabular-nums">0.418 °C</span>).
        </p>
      </section>

      {/* 04 Projects */}
      <section>
        <h2 className="font-mono text-[11px] print:text-[8.5pt] uppercase tracking-[0.09em] text-muted font-medium border-b border-border-subtle pb-1 mb-2">
          04 — Projects
        </h2>
        <div className="space-y-2 print:space-y-1.5">
          {projects.map((p) => (
            <div key={p.id} className="dossier-project">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="font-semibold text-[14px] print:text-[10pt] text-fg">
                  {p.title}
                </div>
                <div className="flex items-center gap-3 font-mono text-[11px] print:text-[8.5pt] shrink-0">
                  {p.demoUrl && (
                    <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-hover">
                      Live Demo
                    </a>
                  )}
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-hover">
                      {p.link.replace("https://github.com/", "")}
                    </a>
                  )}
                </div>
              </div>
              <p className="text-[13px] print:text-[9pt] text-muted leading-snug">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 05 Skills */}
      <section className="dossier-role">
        <h2 className="font-mono text-[11px] print:text-[8.5pt] uppercase tracking-[0.09em] text-muted font-medium border-b border-border-subtle pb-1 mb-2">
          05 — Technical Skills
        </h2>
        <div className="space-y-1 font-mono text-[12px] print:text-[8.5pt] text-fg">
          {techStack.map((grp) => (
            <div key={grp.category}>
              <span className="text-muted">{grp.category}:</span>{" "}
              <span>{grp.skills.join(", ")}</span>
            </div>
          ))}
          <div className="pt-1 text-muted">
            Also worked with: {profileData.alsoWorkedWith.join(", ")}.
          </div>
        </div>
      </section>
    </article>
  );
}
