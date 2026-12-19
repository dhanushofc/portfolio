"use client";

import React, { useSyncExternalStore } from "react";
import { Sun, Moon } from "lucide-react";

interface ThemeToggleProps {
  className?: string;
}

const subscribe = (callback: () => void) => {
  const observer = new MutationObserver(callback);
  if (typeof document !== "undefined") {
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
  }
  return () => observer.disconnect();
};

const getSnapshot = () => {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("light");
};

const getServerSnapshot = () => false;

export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const isLight = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleTheme = () => {
    const root = document.documentElement;
    if (root.classList.contains("light")) {
      root.classList.remove("light");
      localStorage.setItem("portfolio-theme", "dark");
    } else {
      root.classList.add("light");
      localStorage.setItem("portfolio-theme", "light");
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className={`flex items-center justify-center w-8 h-8 bg-surface-2 hover:border-border text-fg border border-border-subtle rounded-[4px] transition-colors cursor-pointer ${className}`}
      title={isLight ? "Switch to INK_DARK" : "Switch to INK_LIGHT"}
      aria-label={isLight ? "Switch to INK_DARK theme" : "Switch to INK_LIGHT theme"}
    >
      {isLight ? (
        <Moon className="w-3.5 h-3.5 text-fg" />
      ) : (
        <Sun className="w-3.5 h-3.5 text-fg" />
      )}
    </button>
  );
}
