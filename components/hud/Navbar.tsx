"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Menu, X, Terminal, FileText, Volume2, VolumeX, FileDown } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { usePlatform } from "@/hooks/usePlatform";
import { soundFX } from "@/utils/audio";
import { profileData } from "@/data/profile";

interface NavbarProps {
  onOpenCommandMenu: () => void;
  onOpenTerminal?: () => void;
  onOpenExecutiveSummary?: () => void;
}

const navSections = [
  { id: "intro", label: "01 INTRO" },
  { id: "about", label: "02 PROFILE" },
  { id: "experience", label: "03 EXPERIENCE" },
  { id: "projects", label: "04 PROJECTS" },
  { id: "techstack", label: "05 STACK" },
  { id: "contact", label: "06 CONTACT" },
];

export default function Navbar({
  onOpenCommandMenu,
  onOpenTerminal,
  onOpenExecutiveSummary,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const soundEnabled = useSyncExternalStore(
    soundFX.subscribe,
    soundFX.getSoundEnabled,
    () => false
  );
  const { shortcutLabel } = usePlatform();

  const activeSection = useScrollSpy(
    navSections.map((s) => s.id),
    120
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleSound = () => {
    soundFX.toggleSound();
  };

  const scrollTo = (id: string) => {
    soundFX.playClick();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-4 inset-x-0 z-40 flex justify-center px-4 pointer-events-none">
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`pointer-events-auto flex items-center justify-between gap-2.5 px-4 py-2 rounded-full border transition-all duration-300 ${
          isScrolled
            ? "bg-ctp-crust/85 border-ctp-surface1/70 shadow-2xl backdrop-blur-md"
            : "bg-ctp-surface0/60 border-ctp-surface1/40 backdrop-blur-sm shadow-lg"
        } max-w-5xl w-full`}
      >
        {/* Brand / Logo Callout */}
        <button
          onClick={() => scrollTo("intro")}
          className="flex items-center gap-2 font-mono text-xs font-bold text-ctp-text hover:text-ctp-blue transition-colors cursor-pointer group"
        >
          <span className="w-2 h-2 rounded-full bg-ctp-mauve group-hover:scale-125 transition-transform" />
          <span className="tracking-widest">DHANUSH.G</span>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-0.5 font-mono text-[11px]">
          {navSections.map((s) => {
            const isActive = activeSection === s.id;
            return (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className={`relative px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                  isActive
                    ? "text-ctp-blue font-bold"
                    : "text-ctp-subtext0 hover:text-ctp-text hover:bg-ctp-surface1/30"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 bg-ctp-blue/15 border border-ctp-blue/30 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                {s.label}
              </button>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5">
          {/* Executive Summary Button */}
          {onOpenExecutiveSummary && (
            <button
              onClick={() => {
                soundFX.playClick();
                onOpenExecutiveSummary();
              }}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-ctp-surface0/80 hover:bg-ctp-surface1 text-ctp-subtext0 hover:text-ctp-text border border-ctp-surface1/60 font-mono text-[11px] transition-colors cursor-pointer"
              title="1-Page Executive Dossier (For Hiring Teams)"
            >
              <FileText className="w-3.5 h-3.5 text-ctp-peach" />
              <span className="hidden xl:inline">Executive</span>
            </button>
          )}

          {/* Direct Resume Link */}
          {profileData.links.resume && (
            <a
              href={profileData.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundFX.playClick()}
              className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-ctp-surface0/80 hover:bg-ctp-surface1 text-ctp-subtext0 hover:text-ctp-text border border-ctp-surface1/60 font-mono text-[11px] transition-colors"
              title="Download PDF Resume"
            >
              <FileDown className="w-3.5 h-3.5 text-ctp-sky" />
              <span>Resume</span>
            </a>
          )}

          {/* Terminal Launcher */}
          {onOpenTerminal && (
            <button
              onClick={() => {
                soundFX.playClick();
                onOpenTerminal();
              }}
              className="hidden sm:flex items-center justify-center w-8 h-8 rounded-full bg-ctp-surface0 hover:bg-ctp-surface1 text-ctp-green border border-ctp-surface1/50 transition-colors cursor-pointer"
              title="Launch Terminal Dossier"
              aria-label="Launch Terminal"
            >
              <Terminal className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className={`flex items-center justify-center w-8 h-8 rounded-full border transition-colors cursor-pointer ${
              soundEnabled
                ? "bg-ctp-mauve/20 text-ctp-mauve border-ctp-mauve/40"
                : "bg-ctp-surface0 text-ctp-overlay1 border-ctp-surface1/50 hover:text-ctp-text"
            }`}
            title={soundEnabled ? "Mute HUD Audio" : "Enable HUD Audio"}
            aria-label="Toggle Sound"
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>

          {/* Command Menu Trigger with OS-Adaptive Shortcut Badge */}
          <button
            onClick={() => {
              soundFX.playClick();
              onOpenCommandMenu();
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-ctp-surface0/90 hover:bg-ctp-surface1 text-ctp-subtext0 hover:text-ctp-text border border-ctp-surface1/60 rounded-full font-mono text-[11px] transition-all cursor-pointer"
            title={`Search Commands (${shortcutLabel})`}
          >
            <Search className="w-3.5 h-3.5 text-ctp-mauve" />
            <span className="hidden md:inline">Search</span>
            <kbd className="text-[9px] bg-ctp-mantle text-ctp-sky px-1.5 py-0.5 rounded border border-ctp-surface1/70 font-mono font-semibold">
              {shortcutLabel}
            </kbd>
          </button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Mobile Menu Button */}
          <button
            onClick={() => {
              soundFX.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="lg:hidden flex items-center justify-center w-8 h-8 rounded-full bg-ctp-surface0 text-ctp-text border border-ctp-surface1/60 transition-colors cursor-pointer"
            aria-label="Toggle Mobile Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed top-18 inset-x-4 max-w-md mx-auto pointer-events-auto bg-ctp-base/95 border-2 border-ctp-surface1/80 rounded-2xl p-4 shadow-2xl backdrop-blur-xl z-50 manga-border lg:hidden"
          >
            <div className="flex flex-col gap-1.5 font-mono text-xs">
              {navSections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => scrollTo(s.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl transition-colors cursor-pointer flex items-center justify-between ${
                    activeSection === s.id
                      ? "bg-ctp-blue/15 text-ctp-blue font-bold border border-ctp-blue/30"
                      : "text-ctp-text hover:bg-ctp-surface1/40"
                  }`}
                >
                  <span>{s.label}</span>
                  {activeSection === s.id && <span className="text-ctp-sky text-[10px]">ACTIVE</span>}
                </button>
              ))}

              <div className="pt-2 mt-2 border-t border-ctp-surface1/60 flex flex-wrap items-center justify-between gap-2">
                {onOpenExecutiveSummary && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenExecutiveSummary();
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-ctp-peach font-mono text-xs"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Executive View</span>
                  </button>
                )}
                {onOpenTerminal && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenTerminal();
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-ctp-green font-mono text-xs"
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Terminal CLI</span>
                  </button>
                )}
                {profileData.links.resume && (
                  <a
                    href={profileData.links.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 text-ctp-sky font-mono text-xs"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>Resume</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
