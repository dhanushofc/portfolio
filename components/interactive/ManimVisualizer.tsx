"use client";

import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, Sparkles } from "lucide-react";
import Badge from "../ui/Badge";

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
    // Round to 2 decimal places to avoid floating point precision differences between Node and Browser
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
    <div className="p-4 bg-ctp-crust/90 border border-ctp-surface1/70 rounded-xl my-4 font-mono select-none">
      {/* Visualizer Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-ctp-surface1/60 text-xs">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-ctp-pink animate-spin" style={{ animationDuration: "6s" }} />
          <span className="text-ctp-text font-bold text-[11px]">
            MANIM // VECTOR_PARAMETRIC_ENGINE
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => {
              setMode("sine");
              if (polylineRef.current) {
                polylineRef.current.setAttribute("points", calculatePoints(phaseRef.current, "sine"));
              }
            }}
            className={`px-2 py-0.5 rounded text-[10px] transition-colors cursor-pointer ${
              mode === "sine"
                ? "bg-ctp-pink text-ctp-crust font-bold"
                : "bg-ctp-surface0 text-ctp-subtext0 hover:text-ctp-text"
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
            className={`px-2 py-0.5 rounded text-[10px] transition-colors cursor-pointer ${
              mode === "fourier"
                ? "bg-ctp-mauve text-ctp-crust font-bold"
                : "bg-ctp-surface0 text-ctp-subtext0 hover:text-ctp-text"
            }`}
          >
            Superposition
          </button>
        </div>
      </div>

      {/* SVG Canvas Frame */}
      <div className="relative bg-ctp-base/90 p-2 rounded-lg border border-ctp-surface1/40 mb-3 flex items-center justify-center overflow-hidden">
        {/* Background Coordinate Grid */}
        <div className="absolute inset-0 bg-halftone opacity-20 pointer-events-none" />

        <svg viewBox="0 0 300 100" className="w-full h-24 overflow-visible">
          {/* Coordinate Axes */}
          <line x1="0" y1="50" x2="300" y2="50" stroke="rgba(147, 153, 178, 0.3)" strokeDasharray="3,3" />
          <line x1="150" y1="0" x2="150" y2="100" stroke="rgba(147, 153, 178, 0.3)" strokeDasharray="3,3" />

          {/* Animated Parametric Wave Path */}
          <polyline
            ref={polylineRef}
            fill="none"
            stroke="url(#manimGradient)"
            strokeWidth="2.5"
            points={initialPoints}
          />

          {/* Gradient Definition */}
          <defs>
            <linearGradient id="manimGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#89b4fa" />
              <stop offset="50%" stopColor="#cba6f7" />
              <stop offset="100%" stopColor="#f5c2e7" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Controls Footer */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 bg-ctp-surface0 hover:bg-ctp-surface1 text-ctp-text rounded-md border border-ctp-surface1 transition-colors cursor-pointer"
            title={isPlaying ? "Pause Animation" : "Play Animation"}
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          </button>
          <span className="text-ctp-sky text-[10px]">
            {mode === "sine" ? "f(x) = A·sin(kx - ωt)" : "f(x) = ∑ A_n·sin(n(kx - ωt))"}
          </span>
        </div>

        <Badge variant="accent" size="sm">
          60 FPS VECTOR
        </Badge>
      </div>
    </div>
  );
}
