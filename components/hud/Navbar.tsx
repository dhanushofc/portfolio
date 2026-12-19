"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Menu, X, Terminal, FileText } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { usePlatform } from "@/hooks/usePlatform";
import { profileData } from "@/data/profile";

interface NavbarProps {
  onOpenCommandMenu: () => void;
  onOpenTerminal?: () => void;
  onOpenExecutiveSummary?: () => void;
}

const navSections = [
  { id: "about", label: "PROFILE" },
  { id: "research", label: "RESEARCH" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "projects", label: "PROJECTS" },
  { id: "techstack", label: "STACK" },
  { id: "contact", label: "CONTACT" },
];

export default function Navbar({
  onOpenCommandMenu,
  onOpenTerminal,
  onOpenExecutiveSummary,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const { shortcutLabel } = usePlatform();

  const activeSection = useScrollSpy(
    navSections.map((s) => s.id),
    120
  );

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (mobileMenuOpen) {
        setHidden(false);
      } else if (currentY > 120 && currentY > lastScrollY.current) {
        setHidden(true);
      } else if (currentY < lastScrollY.current || currentY <= 120) {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenuOpen]);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 pointer-events-none">
      <motion.nav
        initial={{ y: -56, opacity: 0 }}
        animate={{ y: hidden ? -56 : 0, opacity: 1 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="pointer-events-auto w-full h-14 bg-surface border-b border-border-subtle"
      >
        <div className="max-w-[1080px] mx-auto h-full px-5 md:px-6 flex items-center justify-between gap-4">
          {/* Wordmark */}
          <button
            onClick={() => scrollTo("intro")}
            className="font-mono text-[13px] font-medium uppercase tracking-[0.09em] text-fg hover:text-accent transition-colors cursor-pointer shrink-0"
          >
            DHANUSH.G
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-4 font-mono text-[11px] font-medium uppercase tracking-[0.09em]">
            {navSections.map((s) => {
              const isActive = activeSection === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => scrollTo(s.id)}
                  className={`py-1 transition-colors cursor-pointer ${
                    isActive
                      ? "text-accent"
                      : "text-muted hover:text-fg"
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Command Menu Trigger */}
            <button
              onClick={onOpenCommandMenu}
              className="flex items-center gap-1.5 px-2.5 h-8 bg-surface-2 hover:border-border text-muted hover:text-fg border border-border-subtle rounded-[4px] font-mono text-[11px] transition-colors cursor-pointer"
              title={`Search (${shortcutLabel})`}
              aria-label="Open command menu"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden md:inline text-[11px] text-muted font-mono">
                {shortcutLabel}
              </kbd>
            </button>

            {/* Terminal Launcher */}
            {onOpenTerminal && (
              <button
                onClick={onOpenTerminal}
                className="hidden sm:flex items-center justify-center w-8 h-8 rounded-[4px] bg-surface-2 text-muted hover:text-fg border border-border-subtle transition-colors cursor-pointer"
                title="Launch Terminal"
                aria-label="Launch Terminal"
              >
                <Terminal className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Executive Modal Trigger */}
            {onOpenExecutiveSummary && (
              <button
                onClick={onOpenExecutiveSummary}
                className="hidden xl:flex items-center justify-center w-8 h-8 rounded-[4px] bg-surface-2 text-muted hover:text-fg border border-border-subtle transition-colors cursor-pointer"
                title="Quick Dossier Preview"
                aria-label="Quick Dossier Preview"
              >
                <FileText className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Resume — only accent-filled control */}
            {profileData.links.resume && (
              <Link
                href={profileData.links.resume}
                className="hidden md:inline-flex items-center h-8 px-3 rounded-[4px] bg-accent hover:bg-accent-hover text-on-accent font-mono text-[11px] font-medium uppercase tracking-[0.09em] transition-colors"
              >
                Resume
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden flex items-center justify-center w-8 h-8 rounded-[4px] bg-surface-2 text-fg border border-border-subtle transition-colors cursor-pointer"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            className="pointer-events-auto lg:hidden fixed top-14 inset-x-0 bg-surface border-b border-border px-5 py-4 z-50"
          >
            <div className="flex flex-col font-mono text-[12px] uppercase tracking-[0.09em]">
              {navSections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => scrollTo(s.id)}
                  className={`w-full text-left py-2.5 border-b border-border-subtle last:border-b-0 transition-colors cursor-pointer ${
                    activeSection === s.id
                      ? "text-accent font-medium"
                      : "text-fg hover:text-accent"
                  }`}
                >
                  {s.label}
                </button>
              ))}

              <div className="pt-3 mt-2 border-t border-border-subtle flex flex-wrap items-center gap-3">
                {profileData.links.resume && (
                  <Link
                    href={profileData.links.resume}
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center px-3 py-1.5 rounded-[4px] bg-accent hover:bg-accent-hover text-on-accent font-mono text-[11px] font-medium"
                  >
                    Resume
                  </Link>
                )}
                {onOpenExecutiveSummary && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenExecutiveSummary();
                    }}
                    className="inline-flex items-center gap-1.5 py-1.5 text-muted hover:text-fg font-mono text-[11px] cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Summary</span>
                  </button>
                )}
                {onOpenTerminal && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenTerminal();
                    }}
                    className="inline-flex items-center gap-1.5 py-1.5 text-muted hover:text-fg font-mono text-[11px] cursor-pointer"
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Terminal</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
