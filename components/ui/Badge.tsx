import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "neutral" | "active" | "open";
  className?: string;
}

export default function Badge({
  children,
  variant = "neutral",
  className = "",
}: BadgeProps) {
  const variantClasses = {
    neutral: "bg-surface-2 text-muted border-border-subtle",
    active: "bg-accent-subtle text-accent border-border",
    open: "bg-status-open-subtle text-status-open border-border-subtle",
  };

  return (
    <span
      className={`inline-flex items-center gap-1 font-mono text-[12px] leading-tight tracking-[0.01em] px-2 py-1 rounded-[4px] border select-none ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
