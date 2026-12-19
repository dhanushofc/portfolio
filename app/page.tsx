"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import Navbar from "@/components/hud/Navbar";
import ScrollProgress from "@/components/hud/ScrollProgress";
import CommandMenu from "@/components/hud/CommandMenu";
import Toast from "@/components/ui/Toast";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Research from "@/components/Research";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import TechStack from "@/components/TechStack";
import CurrentlyLearning from "@/components/CurrentlyLearning";
import Contact from "@/components/Contact";
import TerminalDossier from "@/components/interactive/TerminalDossier";
import ExecutiveSummaryModal from "@/components/interactive/ExecutiveSummaryModal";
import { useClipboard } from "@/hooks/useClipboard";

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

export default function Home() {
  const [commandMenuOpen, setCommandMenuOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [executiveSummaryOpen, setExecutiveSummaryOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);

  const isLight = useSyncExternalStore(subscribeTheme, getIsLight, () => false);
  const { copy, copied } = useClipboard();

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2600);
  };

  const handleCopyEmail = async () => {
    const success = await copy("dhanush4edu@gmail.com");
    if (success) {
      showToast("dhanush4edu@gmail.com copied to clipboard.");
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandMenuOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-base text-fg overflow-x-hidden">
      <ScrollProgress />

      <Navbar
        onOpenCommandMenu={() => setCommandMenuOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenExecutiveSummary={() => setExecutiveSummaryOpen(true)}
      />

      <main className="w-full">
        <Hero onOpenTerminal={() => setTerminalOpen(true)} />
        <About />
        <Research />
        <Experience />
        <Projects />
        <TechStack />
        <CurrentlyLearning />
        <Contact onCopyEmail={handleCopyEmail} hasCopied={copied} />
      </main>

      <CommandMenu
        isOpen={commandMenuOpen}
        onClose={() => setCommandMenuOpen(false)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onCopyEmail={handleCopyEmail}
      />

      <TerminalDossier
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      <ExecutiveSummaryModal
        isOpen={executiveSummaryOpen}
        onClose={() => setExecutiveSummaryOpen(false)}
      />

      <Toast message={toastMessage} visible={toastVisible} />

      <footer className="w-full max-w-[1080px] mx-auto px-5 md:px-6 py-8 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.09em] text-muted border-t border-border-subtle">
        <span>© 2026 Dhanush Ginkala</span>
        <div className="flex items-center gap-4">
          <span>{isLight ? "INK_LIGHT" : "INK_DARK"}</span>
          <span>NEXT_16_REACT_19</span>
        </div>
      </footer>
    </div>
  );
}
