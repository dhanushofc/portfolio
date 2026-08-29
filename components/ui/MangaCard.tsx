"use client";

import React, { useRef } from "react";
import { motion, useSpring, useTransform, useReducedMotion } from "framer-motion";

interface MangaCardProps {
  children: React.ReactNode;
  className?: string;
  enableTilt?: boolean;
  skewOnHover?: boolean;
  highlightGlow?: boolean;
}

export default function MangaCard({
  children,
  className = "",
  enableTilt = true,
  skewOnHover = false,
  highlightGlow = true,
}: MangaCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Gentle Spring tilt values
  const rotateX = useSpring(0, { stiffness: 160, damping: 18 });
  const rotateY = useSpring(0, { stiffness: 160, damping: 18 });

  // Sheen coordinates
  const sheenX = useSpring(50, { stiffness: 140, damping: 20 });
  const sheenY = useSpring(50, { stiffness: 140, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !enableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    rotateX.set(-y * 14);
    rotateY.set(x * 14);

    sheenX.set(((e.clientX - rect.left) / rect.width) * 100);
    sheenY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    sheenX.set(50);
    sheenY.set(50);
  };

  const backgroundSheen = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(203, 166, 247, 0.1) 0%, transparent 60%)`
  );

  return (
    <div style={{ perspective: 1200 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: enableTilt ? rotateX : 0,
          rotateY: enableTilt ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        className={`group relative overflow-hidden bg-ctp-surface0/60 border border-ctp-surface1/60 hover:border-ctp-mauve/60 backdrop-blur-md p-6 md:p-8 rounded-2xl transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] h-full manga-border ${
          skewOnHover ? "manga-skew-hover" : ""
        } ${className}`}
      >
        {/* Corner HUD Brackets */}
        <span
          style={{ transform: "translateZ(20px)" }}
          className="absolute top-2 left-2 text-[10px] font-mono text-ctp-overlay0 select-none pointer-events-none group-hover:text-ctp-sky transition-colors duration-200"
        >
          ┌
        </span>
        <span
          style={{ transform: "translateZ(20px)" }}
          className="absolute top-2 right-2 text-[10px] font-mono text-ctp-overlay0 select-none pointer-events-none group-hover:text-ctp-sky transition-colors duration-200"
        >
          ┐
        </span>
        <span
          style={{ transform: "translateZ(20px)" }}
          className="absolute bottom-2 left-2 text-[10px] font-mono text-ctp-overlay0 select-none pointer-events-none group-hover:text-ctp-sky transition-colors duration-200"
        >
          └
        </span>
        <span
          style={{ transform: "translateZ(20px)" }}
          className="absolute bottom-2 right-2 text-[10px] font-mono text-ctp-overlay0 select-none pointer-events-none group-hover:text-ctp-sky transition-colors duration-200"
        >
          ┘
        </span>

        {/* Halftone texture reveal on hover */}
        <div className="absolute inset-0 bg-halftone opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0" />

        {/* Dynamic Sheen Overlay */}
        {highlightGlow && (
          <motion.div
            style={{ backgroundImage: backgroundSheen, transform: "translateZ(8px)" }}
            className="absolute inset-0 pointer-events-none z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
        )}

        {/* Ambient colored border edge */}
        <div className="absolute -inset-px bg-gradient-to-r from-ctp-blue via-ctp-mauve to-ctp-pink opacity-0 group-hover:opacity-15 transition-opacity duration-300 blur-sm pointer-events-none z-0" />

        {/* Content wrapper with 3D depth */}
        <div
          className="relative z-10 h-full flex flex-col justify-between"
          style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}
