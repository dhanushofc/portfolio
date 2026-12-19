"use client";

import React, { useState, useSyncExternalStore } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";

type RGB = [number, number, number];

function parseHexToRgb(hex: string): RGB | null {
  const clean = hex.trim().replace(/^#/, "");
  if (clean.length !== 6) return null;
  const n = parseInt(clean, 16);
  if (Number.isNaN(n)) return null;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function linearize(channel: number): number {
  const s = channel / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

function relativeLuminance([r, g, b]: RGB): number {
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

function contrastRatio(l1: number, l2: number): number {
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function mixRgb(a: RGB, b: RGB, pct: number): RGB {
  const t = pct / 100;
  return [
    Math.round(t * a[0] + (1 - t) * b[0]),
    Math.round(t * a[1] + (1 - t) * b[1]),
    Math.round(t * a[2] + (1 - t) * b[2]),
  ];
}

const subscribeTheme = (callback: () => void) => {
  const observer = new MutationObserver(callback);
  if (typeof document !== "undefined") {
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
  }
  return () => observer.disconnect();
};

const getIsLight = () => {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("light");
};

function resolveCellStyle(intensity: number, isLight: boolean): { pct: number; color: string } {
  // Read live theme token RGBs from CSS custom properties (fallback numeric tuples for SSR)
  let accent: RGB = isLight ? [59, 91, 219] : [124, 155, 255];
  let surface2: RGB = isLight ? [237, 235, 229] : [27, 33, 43];
  let textRgb: RGB = isLight ? [17, 17, 17] : [230, 237, 243];
  let onAccentRgb: RGB = isLight ? [255, 255, 255] : [13, 17, 23];

  if (typeof document !== "undefined") {
    const styles = getComputedStyle(document.documentElement);
    accent = parseHexToRgb(styles.getPropertyValue("--accent")) ?? accent;
    surface2 = parseHexToRgb(styles.getPropertyValue("--surface-2")) ?? surface2;
    textRgb = parseHexToRgb(styles.getPropertyValue("--text")) ?? textRgb;
    onAccentRgb = parseHexToRgb(styles.getPropertyValue("--on-accent")) ?? onAccentRgb;
  }

  const textLum = relativeLuminance(textRgb);
  const onAccentLum = relativeLuminance(onAccentRgb);

  const evaluate = (p: number) => {
    const bgLum = relativeLuminance(mixRgb(accent, surface2, p));
    const cText = contrastRatio(bgLum, textLum);
    const cOnAccent = contrastRatio(bgLum, onAccentLum);
    return {
      best: Math.max(cText, cOnAccent),
      color: cOnAccent > cText ? "var(--on-accent)" : "var(--text)",
    };
  };

  let pct = Math.round(intensity * 100);
  let res = evaluate(pct);

  // If a midpoint sits just below WCAG 4.5:1 against both ink tokens, snap to the nearest >=4.5:1 step.
  if (res.best < 4.5) {
    let down = pct;
    while (down > 0 && evaluate(down).best < 4.5) down -= 1;
    let up = pct;
    while (up < 100 && evaluate(up).best < 4.5) up += 1;

    const downOk = evaluate(down).best >= 4.5;
    const upOk = evaluate(up).best >= 4.5;

    if (downOk && upOk) {
      pct = pct - down <= up - pct ? down : up;
    } else if (downOk) {
      pct = down;
    } else if (upOk) {
      pct = up;
    }
    res = evaluate(pct);
  }

  return { pct, color: res.color };
}

export default function SSTVisualizer() {
  const [day, setDay] = useState(1);
  const [model, setModel] = useState<"convlstm" | "chronos">("convlstm");
  const [isPlaying, setIsPlaying] = useState(false);
  const isLight = useSyncExternalStore(subscribeTheme, getIsLight, () => false);

  React.useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying) {
      interval = setInterval(() => {
        setDay((prev) => (prev >= 7 ? 1 : prev + 1));
      }, 900);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const gridCells = React.useMemo(() => {
    const cells = [];
    const baseTemp = 28.2;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 7; c++) {
        const variation =
          Math.sin((r + day * 0.4) * 0.8) * 1.2 +
          Math.cos((c + day * 0.3) * 0.6) * 0.9 +
          (model === "chronos" ? 0.15 : -0.1);
        const temp = (baseTemp + variation).toFixed(1);
        const intensity = Math.min(
          1,
          Math.max(0, (parseFloat(temp) - 27.0) / 3.5)
        );
        cells.push({ r, c, temp, intensity });
      }
    }
    return cells;
  }, [day, model]);

  return (
    <div className="p-3 bg-code-surface border border-border-subtle rounded-[4px] my-4 font-mono select-none">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-border-subtle text-[11px]">
        <span className="text-code-text font-medium uppercase tracking-[0.06em]">
          ARABIAN_SEA // SST_TENSOR
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setModel("convlstm")}
            className={`px-2 py-0.5 rounded-[4px] border text-[11px] transition-colors cursor-pointer ${
              model === "convlstm"
                ? "bg-accent-subtle text-accent border-border font-medium"
                : "bg-surface text-muted border-border-subtle hover:text-fg"
            }`}
          >
            ConvLSTM
          </button>
          <button
            onClick={() => setModel("chronos")}
            className={`px-2 py-0.5 rounded-[4px] border text-[11px] transition-colors cursor-pointer ${
              model === "chronos"
                ? "bg-accent-subtle text-accent border-border font-medium"
                : "bg-surface text-muted border-border-subtle hover:text-fg"
            }`}
          >
            Chronos
          </button>
        </div>
      </div>

      {/* 2D Heatmap Grid — luminance-checked label colour, >= 4.5:1 on every cell in both themes */}
      <div className="bg-surface p-2 rounded-[4px] border border-border-subtle mb-3">
        <div className="grid grid-cols-7 gap-1">
          {gridCells.map((cell, idx) => {
            const { pct, color } = resolveCellStyle(cell.intensity, isLight);
            return (
              <div
                key={idx}
                className="h-7 rounded-[2px] flex items-center justify-center text-[11px] tabular-nums transition-colors duration-300 border border-border-subtle"
                style={{
                  backgroundColor: `color-mix(in srgb, var(--accent) ${pct}%, var(--surface-2))`,
                  color,
                }}
              >
                <span>{cell.temp}°</span>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-between text-[11px] text-muted mt-2 px-1">
          <span>27.0°C</span>
          <div
            className="w-24 h-1.5 rounded-[2px] border border-border-subtle"
            style={{
              backgroundImage: "linear-gradient(to right, var(--surface-2), var(--accent))",
            }}
          />
          <span>30.5°C</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 bg-surface hover:border-border text-fg rounded-[4px] border border-border-subtle transition-colors cursor-pointer"
            title={isPlaying ? "Pause Forecast" : "Play Forecast Animation"}
            aria-label={isPlaying ? "Pause forecast" : "Play forecast"}
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setDay(1);
            }}
            className="p-1.5 bg-surface hover:border-border text-muted hover:text-fg rounded-[4px] border border-border-subtle transition-colors cursor-pointer"
            title="Reset to Day 1"
            aria-label="Reset to Day 1"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
          <span className="text-fg font-medium tabular-nums">
            T+{day}D
          </span>
        </div>

        {/* Day Slider */}
        <div className="flex items-center gap-2 flex-1 max-w-[160px]">
          <span className="text-[11px] text-muted">D1</span>
          <input
            type="range"
            min="1"
            max="7"
            value={day}
            onChange={(e) => {
              setIsPlaying(false);
              setDay(parseInt(e.target.value, 10));
            }}
            aria-label="Forecast horizon day"
            className="w-full h-1 bg-border-subtle rounded-[2px] appearance-none cursor-pointer accent-accent"
          />
          <span className="text-[11px] text-muted">D7</span>
        </div>

        <span className="tag-neutral tabular-nums">
          RMSE: 0.1196 °C
        </span>
      </div>
    </div>
  );
}
