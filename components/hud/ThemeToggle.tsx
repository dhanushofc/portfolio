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
      className={`flex items-center justify-center w-9 h-9 bg-ctp-surface0/80 hover:bg-ctp-surface1 text-ctp-text border border-ctp-surface1/60 rounded-full transition-all duration-200 cursor-pointer active:scale-95 ${className}`}
      title={isLight ? "Switch to Mocha (Dark)" : "Switch to Latte (Light)"}
      aria-label="Toggle Theme"
    >
      {isLight ? (
        <Moon className="w-4 h-4 text-ctp-mauve hover:rotate-12 transition-transform duration-200" />
      ) : (
        <Sun className="w-4 h-4 text-ctp-peach hover:rotate-45 transition-transform duration-200" />
      )}
    </button>
  );
}
