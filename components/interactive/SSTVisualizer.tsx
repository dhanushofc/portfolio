"use client";

import React, { useState } from "react";
import { Play, Pause, RotateCcw, Activity } from "lucide-react";
import Badge from "../ui/Badge";

export default function SSTVisualizer() {
  const [day, setDay] = useState(1);
  const [model, setModel] = useState<"convlstm" | "chronos">("convlstm");
  const [isPlaying, setIsPlaying] = useState(false);

  // Auto-play interval
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setDay((prev) => (prev >= 7 ? 1 : prev + 1));
      }, 900);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Compute thermal matrix based on day and selected model
  const gridCells = React.useMemo(() => {
    const cells = [];
    const baseTemp = 28.2;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 7; c++) {
        // Temperature gradient with temporal variation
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
    <div className="p-4 bg-ctp-crust/90 border border-ctp-surface1/70 rounded-xl my-4 font-mono select-none">
      {/* Visualizer Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-ctp-surface1/60 text-xs">
        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-ctp-green animate-pulse" />
          <span className="text-ctp-text font-bold text-[11px]">
            ARABIAN_SEA // SST_TENSOR_FORECASTER
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setModel("convlstm")}
            className={`px-2 py-0.5 rounded text-[10px] transition-colors cursor-pointer ${
              model === "convlstm"
                ? "bg-ctp-blue text-ctp-crust font-bold"
                : "bg-ctp-surface0 text-ctp-subtext0 hover:text-ctp-text"
            }`}
          >
            ConvLSTM
          </button>
          <button
            onClick={() => setModel("chronos")}
            className={`px-2 py-0.5 rounded text-[10px] transition-colors cursor-pointer ${
              model === "chronos"
                ? "bg-ctp-mauve text-ctp-crust font-bold"
                : "bg-ctp-surface0 text-ctp-subtext0 hover:text-ctp-text"
            }`}
          >
            Chronos
          </button>
        </div>
      </div>

      {/* 2D Heatmap Grid Display */}
      <div className="relative bg-ctp-base/80 p-2.5 rounded-lg border border-ctp-surface1/40 mb-3">
        <div className="grid grid-cols-7 gap-1">
          {gridCells.map((cell, idx) => {
            // Catppuccin color interpolation from blue (cool) to peach/red (warm)
            const red = Math.round(137 + cell.intensity * 106);
            const green = Math.round(180 - cell.intensity * 50);
            const blue = Math.round(250 - cell.intensity * 120);

            return (
              <div
                key={idx}
                className="h-7 rounded flex items-center justify-center text-[9px] font-bold transition-colors duration-300 relative group/cell cursor-crosshair"
                style={{
                  backgroundColor: `rgba(${red}, ${green}, ${blue}, 0.28)`,
                  border: `1px solid rgba(${red}, ${green}, ${blue}, 0.5)`,
                  color: cell.intensity > 0.6 ? "#f38ba8" : "#89dceb",
                }}
              >
                <span>{cell.temp}°</span>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-between text-[8px] text-ctp-subtext0 mt-2 px-1">
          <span>COOL (27.0°C)</span>
          <div className="w-24 h-1.5 rounded-full bg-gradient-to-r from-ctp-blue via-ctp-yellow to-ctp-red opacity-80" />
          <span>WARM (30.5°C)</span>
        </div>
      </div>

      {/* Timeline Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 bg-ctp-surface0 hover:bg-ctp-surface1 text-ctp-text rounded-md border border-ctp-surface1 transition-colors cursor-pointer"
            title={isPlaying ? "Pause Forecast" : "Play Forecast Animation"}
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setDay(1);
            }}
            className="p-1.5 bg-ctp-surface0 hover:bg-ctp-surface1 text-ctp-subtext0 hover:text-ctp-text rounded-md border border-ctp-surface1 transition-colors cursor-pointer"
            title="Reset to Day 1"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
          <span className="text-ctp-pink font-bold text-[10px]">
            HORIZON: T+{day} DAYS
          </span>
        </div>

        {/* Day Slider */}
        <div className="flex items-center gap-2 flex-1 max-w-xs">
          <span className="text-[9px] text-ctp-subtext0">D1</span>
          <input
            type="range"
            min="1"
            max="7"
            value={day}
            onChange={(e) => {
              setIsPlaying(false);
              setDay(parseInt(e.target.value));
            }}
            className="w-full h-1 bg-ctp-surface1 rounded-lg appearance-none cursor-pointer accent-ctp-blue"
          />
          <span className="text-[9px] text-ctp-subtext0">D7</span>
        </div>

        <Badge variant="primary" size="sm">
          RMSE: 0.28°C
        </Badge>
      </div>
    </div>
  );
}
