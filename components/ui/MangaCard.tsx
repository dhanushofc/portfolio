import React from "react";

interface PanelCardProps {
  children: React.ReactNode;
  className?: string;
}

export default function MangaCard({ children, className = "" }: PanelCardProps) {
  return (
    <div
      className={`bg-surface border border-border rounded-[4px] p-5 md:p-6 h-full flex flex-col justify-between ${className}`}
    >
      {children}
    </div>
  );
}
