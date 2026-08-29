"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/hud/Navbar";
import ScrollProgress from "@/components/hud/ScrollProgress";
import CommandMenu from "@/components/hud/CommandMenu";
import Toast from "@/components/ui/Toast";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import TechStack from "@/components/TechStack";
import CurrentlyLearning from "@/components/CurrentlyLearning";
import Contact from "@/components/Contact";
import FloatingParticles from "@/components/FloatingParticles";
import CertificateModal from "@/components/interactive/CertificateModal";
import TerminalDossier from "@/components/interactive/TerminalDossier";
import ExecutiveSummaryModal from "@/components/interactive/ExecutiveSummaryModal";
import { CertificationItem } from "@/types/portfolio";
import { useClipboard } from "@/hooks/useClipboard";
import { soundFX } from "@/utils/audio";

export default function Home() {
  const [commandMenuOpen, setCommandMenuOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [executiveSummaryOpen, setExecutiveSummaryOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);

  const { copy, copied } = useClipboard();

  const showToast = (msg: string) => {
    soundFX.playSuccess();
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2600);
  };

  const handleCopyEmail = async () => {
    const success = await copy("dhanushhyd25@gmail.com");
    if (success) {
      showToast("dhanushhyd25@gmail.com copied to clipboard!");
    }
  };

  // Keyboard shortcut listener for Cmd+K and shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        soundFX.playClick();
        setCommandMenuOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-ctp-base bg-screentone text-ctp-text selection:bg-ctp-blue/25 overflow-x-hidden">
      {/* Scroll Progress Bar at very top */}
      <ScrollProgress />

      {/* Dynamic Floating Particles */}
      <FloatingParticles />

      {/* Floating HUD Navigation */}
      <Navbar
        onOpenCommandMenu={() => setCommandMenuOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenExecutiveSummary={() => setExecutiveSummaryOpen(true)}
      />

      {/* Main Continuous Scene Stream */}
      <main className="w-full relative z-10">
        {/* Scene 01: Introduction & Mission */}
        <Hero onOpenTerminal={() => setTerminalOpen(true)} />

        {/* Scene 02: Character Profile & Dossier */}
        <About
          onSelectCert={(cert) => {
            soundFX.playClick();
            setSelectedCert(cert);
          }}
        />

        {/* Scene 03: Experience & Research Arc */}
        <Experience />

        {/* Scene 04: Featured Projects Dossier */}
        <Projects />

        {/* Scene 05: System Loadout & Skills Matrix */}
        <TechStack />

        {/* Scene 05.5: Live Upgrades (Currently Learning) */}
        <CurrentlyLearning />

        {/* Scene 06: Contact & Direct Connect */}
        <Contact onCopyEmail={handleCopyEmail} hasCopied={copied} />
      </main>

      {/* Global Interactive Modals & Command HUD */}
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

      <CertificateModal
        isOpen={!!selectedCert}
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
      />

      <ExecutiveSummaryModal
        isOpen={executiveSummaryOpen}
        onClose={() => setExecutiveSummaryOpen(false)}
      />

      {/* HUD Toast Notifications */}
      <Toast message={toastMessage} visible={toastVisible} />

      {/* Footer HUD layout */}
      <footer className="w-full max-w-6xl mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-4 relative z-20 font-mono text-[9px] text-ctp-subtext0 select-none border-t border-ctp-surface1/30">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-ctp-green" />
          <span>© 2026 DHANUSH GINKALA // SYSTEMS DOSSIER</span>
        </div>
        <div className="flex items-center gap-4 text-ctp-overlay1">
          <span>CATPPUCCIN_MOCHA_LATTE</span>
          <span>NEXT_16_REACT_19</span>
          <span className="text-ctp-sky">BUILD_STATUS: SUCCESS</span>
        </div>
      </footer>
    </div>
  );
}
