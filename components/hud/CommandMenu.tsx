"use client";

import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, Sun, Mail, FileText, Terminal, CornerDownLeft } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/Icons";
import { profileData } from "@/data/profile";

interface CommandItem {
  id: string;
  title: string;
  category: "Navigation" | "Projects" | "Social & Links" | "Actions";
  icon: React.ReactNode;
  action: () => void;
  keywords?: string[];
}

interface CommandMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTerminal?: () => void;
  onCopyEmail?: () => void;
}

export default function CommandMenu({
  isOpen,
  onClose,
  onOpenTerminal,
  onCopyEmail,
}: CommandMenuProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleClose = useCallback(() => {
    setQuery("");
    setSelectedIndex(0);
    onClose();
  }, [onClose]);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    if (root.classList.contains("light")) {
      root.classList.remove("light");
      localStorage.setItem("portfolio-theme", "dark");
    } else {
      root.classList.add("light");
      localStorage.setItem("portfolio-theme", "light");
    }
  }, []);

  const jumpTo = useCallback((id: string) => {
    handleClose();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, [handleClose]);

  const commands: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = [
      {
        id: "nav-hero",
        title: "Scene 01: Introduction & Mission",
        category: "Navigation",
        icon: <ArrowRight className="w-4 h-4 text-ctp-blue" />,
        action: () => jumpTo("intro"),
        keywords: ["hero", "home", "top", "start"],
      },
      {
        id: "nav-about",
        title: "Scene 02: Character Profile & Bio",
        category: "Navigation",
        icon: <ArrowRight className="w-4 h-4 text-ctp-pink" />,
        action: () => jumpTo("about"),
        keywords: ["about", "bio", "education", "profile", "loadout"],
      },
      {
        id: "nav-experience",
        title: "Scene 03: Experience & Research Arc",
        category: "Navigation",
        icon: <ArrowRight className="w-4 h-4 text-ctp-mauve" />,
        action: () => jumpTo("experience"),
        keywords: ["experience", "work", "incois", "skillbanc", "internship"],
      },
      {
        id: "nav-projects",
        title: "Scene 04: Featured Projects Dossier",
        category: "Navigation",
        icon: <ArrowRight className="w-4 h-4 text-ctp-peach" />,
        action: () => jumpTo("projects"),
        keywords: ["projects", "code", "satellitegan", "forecasting", "stress testing"],
      },
      {
        id: "nav-stack",
        title: "Scene 05: System Loadout & Tech Stack",
        category: "Navigation",
        icon: <ArrowRight className="w-4 h-4 text-ctp-green" />,
        action: () => jumpTo("techstack"),
        keywords: ["skills", "stack", "languages", "python", "pytorch", "react"],
      },
      {
        id: "nav-upgrades",
        title: "Scene 05.5: Live Upgrades (Currently Learning)",
        category: "Navigation",
        icon: <ArrowRight className="w-4 h-4 text-ctp-sky" />,
        action: () => jumpTo("upgrades"),
        keywords: ["learning", "agentic", "orchestration", "upgrades"],
      },
      {
        id: "nav-contact",
        title: "Scene 06: Contact & Direct Connect",
        category: "Navigation",
        icon: <ArrowRight className="w-4 h-4 text-ctp-yellow" />,
        action: () => jumpTo("contact"),
        keywords: ["contact", "email", "reach out", "hire"],
      },
    ];

    const projectItems: CommandItem[] = profileData.projects.map((p) => ({
      id: `proj-${p.id}`,
      title: `${p.title} (${p.subtitle})`,
      category: "Projects",
      icon: <FileText className="w-4 h-4 text-ctp-blue" />,
      action: () => {
        handleClose();
        window.open(p.link, "_blank", "noopener,noreferrer");
      },
      keywords: [p.title, p.subtitle, ...p.tech, p.category],
    }));

    const linkItems: CommandItem[] = [
      {
        id: "link-github",
        title: "Open GitHub Profile",
        category: "Social & Links",
        icon: <GithubIcon className="w-4 h-4 text-ctp-text" />,
        action: () => {
          handleClose();
          window.open(profileData.links.github, "_blank", "noopener,noreferrer");
        },
        keywords: ["github", "repositories", "code"],
      },
      {
        id: "link-linkedin",
        title: "Open LinkedIn Profile",
        category: "Social & Links",
        icon: <LinkedinIcon className="w-4 h-4 text-ctp-blue" />,
        action: () => {
          handleClose();
          window.open(profileData.links.linkedin, "_blank", "noopener,noreferrer");
        },
        keywords: ["linkedin", "network", "connect"],
      },
      {
        id: "link-email",
        title: "Copy Email (dhanushhyd25@gmail.com)",
        category: "Social & Links",
        icon: <Mail className="w-4 h-4 text-ctp-peach" />,
        action: () => {
          handleClose();
          if (onCopyEmail) onCopyEmail();
        },
        keywords: ["email", "copy", "mail"],
      },
    ];

    const actionItems: CommandItem[] = [
      {
        id: "act-theme",
        title: "Toggle Theme (Mocha / Latte)",
        category: "Actions",
        icon: <Sun className="w-4 h-4 text-ctp-peach" />,
        action: () => {
          toggleTheme();
          handleClose();
        },
        keywords: ["theme", "dark", "light", "mode", "color"],
      },
    ];

    if (onOpenTerminal) {
      actionItems.push({
        id: "act-terminal",
        title: "Launch Interactive Terminal Dossier",
        category: "Actions",
        icon: <Terminal className="w-4 h-4 text-ctp-green" />,
        action: () => {
          handleClose();
          onOpenTerminal();
        },
        keywords: ["terminal", "cli", "command line", "easter egg", "shell"],
      });
    }

    return [...navItems, ...projectItems, ...linkItems, ...actionItems];
  }, [jumpTo, handleClose, toggleTheme, onOpenTerminal, onCopyEmail]);

  const filteredCommands = useMemo(() => {
    if (!query.trim()) return commands;
    const lower = query.toLowerCase().trim();
    return commands.filter(
      (c) =>
        c.title.toLowerCase().includes(lower) ||
        c.category.toLowerCase().includes(lower) ||
        c.keywords?.some((k) => k.toLowerCase().includes(lower))
    );
  }, [commands, query]);

  // Keyboard navigation inside menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "Escape") {
        handleClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (filteredCommands.length || 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % (filteredCommands.length || 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const selected = filteredCommands[selectedIndex];
        if (selected) {
          selected.action();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex, handleClose]);

  const categories = ["Navigation", "Projects", "Social & Links", "Actions"] as const;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-ctp-crust/80 backdrop-blur-md"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="relative w-full max-w-xl bg-ctp-surface0/95 border-2 border-ctp-surface1 rounded-2xl shadow-2xl overflow-hidden z-10 manga-border"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-ctp-surface1/60 bg-ctp-mantle/80">
              <Search className="w-5 h-5 text-ctp-mauve shrink-0" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Type a scene, project, skill, or action..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                className="w-full bg-transparent text-ctp-text placeholder-ctp-overlay1 font-sans text-sm focus:outline-none"
              />
              <button
                onClick={handleClose}
                className="font-mono text-[10px] text-ctp-overlay0 hover:text-ctp-text px-2 py-0.5 rounded bg-ctp-surface1/50 border border-ctp-surface1 cursor-pointer"
              >
                ESC
              </button>
            </div>

            {/* List */}
            <div className="max-h-[60vh] overflow-y-auto p-2 manga-scrollbar">
              {filteredCommands.length === 0 ? (
                <div className="py-12 text-center text-ctp-subtext0 font-mono text-xs">
                  NO_MATCHING_COMMANDS_FOUND
                </div>
              ) : (
                categories.map((cat) => {
                  const itemsInCat = filteredCommands.filter((c) => c.category === cat);
                  if (itemsInCat.length === 0) return null;

                  return (
                    <div key={cat} className="mb-3 last:mb-0">
                      <div className="px-3 py-1 font-mono text-[9px] uppercase tracking-widest text-ctp-sky/80 font-bold">
                        {"// "}{cat}
                      </div>
                      <div className="space-y-1 mt-1">
                        {itemsInCat.map((item) => {
                          const flatIndex = filteredCommands.indexOf(item);
                          const isSelected = flatIndex === selectedIndex;

                          return (
                            <button
                              key={item.id}
                              onClick={item.action}
                              onMouseEnter={() => setSelectedIndex(flatIndex)}
                              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-sans text-xs transition-all text-left cursor-pointer ${
                                isSelected
                                  ? "bg-ctp-blue/15 text-ctp-blue border border-ctp-blue/30 font-medium"
                                  : "text-ctp-text hover:bg-ctp-surface1/40"
                              }`}
                            >
                              <div className="flex items-center gap-2.5 truncate">
                                {item.icon}
                                <span className="truncate">{item.title}</span>
                              </div>
                              {isSelected && (
                                <CornerDownLeft className="w-3.5 h-3.5 text-ctp-blue shrink-0 ml-2" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2 bg-ctp-mantle/90 border-t border-ctp-surface1/60 flex items-center justify-between font-mono text-[10px] text-ctp-overlay1 select-none">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>ESC Close</span>
              </div>
              <span className="text-ctp-mauve font-bold">COMMAND_PALETTE // v2.0</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
