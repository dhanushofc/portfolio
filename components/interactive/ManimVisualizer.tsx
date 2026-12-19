"use client";

import React, { useState, useEffect, useRef } from "react";
import { Play, Pause } from "lucide-react";

function calculatePoints(phase: number, mode: "sine" | "fourier"): string {
  const points = [];
  const width = 300;
  const height = 100;
  const centerY = height / 2;

  for (let x = 0; x <= width; x += 3) {
    const normX = (x / width) * Math.PI * 4;
    let y = Math.sin(normX - phase) * 32;
    if (mode === "fourier") {
      y += Math.sin((normX - phase) * 3) * 12;
    }
    points.push(`${x},${(centerY + y).toFixed(2)}`);
  }
  return points.join(" ");
}

const initialPoints = calculatePoints(0, "sine");

export default function ManimVisualizer() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [mode, setMode] = useState<"sine" | "fourier">("sine");
  const polylineRef = useRef<SVGPolylineElement>(null);
  const phaseRef = useRef(0);
  const modeRef = useRef(mode);
  const isPlayingRef = useRef(isPlaying);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    let animId: number;
    const update = () => {
      if (isPlayingRef.current) {
        phaseRef.current = (phaseRef.current + 0.035) % (Math.PI * 4);
        if (polylineRef.current) {
          polylineRef.current.setAttribute(
            "points",
            calculatePoints(phaseRef.current, modeRef.current)
          );
        }
      }
      animId = requestAnimationFrame(update);
    };
    animId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="p-3 bg-code-surface border border-border-subtle rounded-[4px] my-4 font-mono select-none">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-border-subtle text-[11px]">
        <span className="text-code-text font-medium uppercase tracking-[0.06em]">
          MANIM // VECTOR_WAVE
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              setMode("sine");
              if (polylineRef.current) {
                polylineRef.current.setAttribute("points", calculatePoints(phaseRef.current, "sine"));
              }
            }}
            className={`px-2 py-0.5 rounded-[4px] border text-[11px] transition-colors cursor-pointer ${
              mode === "sine"
                ? "bg-accent-subtle text-accent border-border font-medium"
                : "bg-surface text-muted border-border-subtle hover:text-fg"
            }`}
          >
            Harmonic
          </button>
          <button
            onClick={() => {
              setMode("fourier");
              if (polylineRef.current) {
                polylineRef.current.setAttribute("points", calculatePoints(phaseRef.current, "fourier"));
              }
            }}
            className={`px-2 py-0.5 rounded-[4px] border text-[11px] transition-colors cursor-pointer ${
              mode === "fourier"
                ? "bg-accent-subtle text-accent border-border font-medium"
                : "bg-surface text-muted border-border-subtle hover:text-fg"
            }`}
          >
            Superposition
          </button>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative bg-surface p-2 rounded-[4px] border border-border-subtle mb-3 flex items-center justify-center overflow-hidden">
        <svg viewBox="0 0 300 100" className="w-full h-24 overflow-visible">
          <line x1="0" y1="50" x2="300" y2="50" stroke="var(--border-subtle)" strokeDasharray="3,3" />
          <line x1="150" y1="0" x2="150" y2="100" stroke="var(--border-subtle)" strokeDasharray="3,3" />

          <polyline
            ref={polylineRef}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            points={initialPoints}
          />
        </svg>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 bg-surface hover:border-border text-fg rounded-[4px] border border-border-subtle transition-colors cursor-pointer"
            title={isPlaying ? "Pause Animation" : "Play Animation"}
            aria-label={isPlaying ? "Pause animation" : "Play animation"}
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          </button>
          <span className="text-muted">
            {mode === "sine" ? "f(x) = A·sin(kx - ωt)" : "f(x) = ∑ A_n·sin(n(kx - ωt))"}
          </span>
        </div>

        <span className="tag-neutral">
          60 FPS VECTOR
        </span>
      </div>
    </div>
  );
}
