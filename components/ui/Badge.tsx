import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "accent" | "success" | "peach" | "outline";
  size?: "sm" | "md";
  className?: string;
}

export default function Badge({
  children,
  variant = "secondary",
  size = "sm",
  className = "",
}: BadgeProps) {
  const sizeClasses = size === "sm" ? "text-[10px] px-2 py-0.5" : "text-xs px-2.5 py-1";

  const variantClasses = {
    primary: "bg-ctp-blue/15 text-ctp-blue border-ctp-blue/30",
    secondary: "bg-ctp-surface1/40 text-ctp-subtext1 border-ctp-surface1/60",
    accent: "bg-ctp-mauve/15 text-ctp-mauve border-ctp-mauve/30",
    success: "bg-ctp-green/15 text-ctp-green border-ctp-green/30",
    peach: "bg-ctp-peach/15 text-ctp-peach border-ctp-peach/30",
    outline: "bg-transparent text-ctp-text border-ctp-overlay0/40",
  };

  return (
    <span
      className={`inline-flex items-center gap-1 font-mono rounded-md border font-medium uppercase tracking-wider select-none ${sizeClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
