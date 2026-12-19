import React from "react";

interface SectionHeaderProps {
  number: string;
  label: string;
  title: string;
}

export default function SectionHeader({ number, label, title }: SectionHeaderProps) {
  return (
    <div className="mb-4 md:mb-5">
      <div className="w-full h-px bg-border-subtle mb-2.5" />
      <p className="section-label">
        {number} — {label}
      </p>
      <h2 className="font-sans text-fg mt-2">{title}</h2>
    </div>
  );
}
