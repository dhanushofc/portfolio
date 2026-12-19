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

  const jumpTo = useCallback(
    (id: string) => {
      handleClose();
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    },
    [handleClose]
  );

  const commands: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = [
      {
        id: "nav-hero",
        title: "Introduction",
        category: "Navigation",
        icon: <ArrowRight className="w-4 h-4 text-muted" />,
        action: () => jumpTo("intro"),
        keywords: ["hero", "home", "top", "start"],
      },
      {
        id: "nav-about",
        title: "01 — Profile & Credentials",
        category: "Navigation",
        icon: <ArrowRight className="w-4 h-4 text-muted" />,
        action: () => jumpTo("about"),
        keywords: ["about", "bio", "education", "profile", "cgpa"],
      },
      {
        id: "nav-research",
        title: "02 — Research (INCOIS SST Forecasting)",
        category: "Navigation",
        icon: <ArrowRight className="w-4 h-4 text-muted" />,
        action: () => jumpTo("research"),
        keywords: ["research", "incois", "sst", "granite", "convlstm", "rmse", "argo"],
      },
      {
        id: "nav-experience",
        title: "03 — Experience",
        category: "Navigation",
        icon: <ArrowRight className="w-4 h-4 text-muted" />,
        action: () => jumpTo("experience"),
        keywords: ["experience", "work", "incois", "skillbanc", "internship"],
      },
      {
        id: "nav-projects",
        title: "04 — Projects",
        category: "Navigation",
        icon: <ArrowRight className="w-4 h-4 text-muted" />,
        action: () => jumpTo("projects"),
        keywords: ["projects", "code", "satellitegan", "hermes", "chat", "manim"],
      },
      {
        id: "nav-stack",
        title: "05 — Technical Stack",
        category: "Navigation",
        icon: <ArrowRight className="w-4 h-4 text-muted" />,
        action: () => jumpTo("techstack"),
        keywords: ["skills", "stack", "languages", "python", "pytorch", "react"],
      },
      {
        id: "nav-upgrades",
        title: "06 — Current Build",
        category: "Navigation",
        icon: <ArrowRight className="w-4 h-4 text-muted" />,
        action: () => jumpTo("upgrades"),
        keywords: ["build", "current", "hermes", "agents"],
      },
      {
        id: "nav-contact",
        title: "07 — Contact",
        category: "Navigation",
        icon: <ArrowRight className="w-4 h-4 text-muted" />,
        action: () => jumpTo("contact"),
        keywords: ["contact", "email", "reach out", "hire"],
      },
    ];

    const projectItems: CommandItem[] = profileData.projects
      .filter((p) => Boolean(p.link))
      .map((p) => ({
        id: `proj-${p.id}`,
        title: `${p.title} (${p.subtitle})`,
        category: "Projects",
        icon: <FileText className="w-4 h-4 text-muted" />,
        action: () => {
          handleClose();
          if (p.link) {
            window.open(p.link, "_blank", "noopener,noreferrer");
          }
        },
        keywords: [p.title, p.subtitle, ...p.tech, p.category],
      }));

    const linkItems: CommandItem[] = [
      {
        id: "link-resume",
        title: "Open Printable Resume (/resume)",
        category: "Social & Links",
        icon: <FileText className="w-4 h-4 text-muted" />,
        action: () => {
          handleClose();
          window.location.href = "/resume";
        },
        keywords: ["resume", "cv", "pdf", "print"],
      },
      {
        id: "link-github",
        title: "Open GitHub Profile",
        category: "Social & Links",
        icon: <GithubIcon className="w-4 h-4 text-muted" />,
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
        icon: <LinkedinIcon className="w-4 h-4 text-muted" />,
        action: () => {
          handleClose();
          window.open(profileData.links.linkedin, "_blank", "noopener,noreferrer");
        },
        keywords: ["linkedin", "network", "connect"],
      },
      {
        id: "link-email",
        title: "Copy Email (dhanush4edu@gmail.com)",
        category: "Social & Links",
        icon: <Mail className="w-4 h-4 text-muted" />,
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
        title: "Toggle Theme (INK_DARK / INK_LIGHT)",
        category: "Actions",
        icon: <Sun className="w-4 h-4 text-muted" />,
        action: () => {
          toggleTheme();
          handleClose();
        },
        keywords: ["theme", "dark", "light", "mode", "ink"],
      },
    ];

    if (onOpenTerminal) {
      actionItems.push({
        id: "act-terminal",
        title: "Launch Interactive Terminal",
        category: "Actions",
        icon: <Terminal className="w-4 h-4 text-muted" />,
        action: () => {
          handleClose();
          onOpenTerminal();
        },
        keywords: ["terminal", "cli", "command line", "shell"],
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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-base/85"
          />

          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="relative w-full max-w-xl bg-surface border border-border rounded-[4px] overflow-hidden z-10"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border-subtle bg-surface-2">
              <Search className="w-4 h-4 text-muted shrink-0" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Jump to a section, project, or action..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                className="w-full bg-transparent text-fg placeholder:text-muted font-sans text-[14px] focus:outline-none"
              />
              <button
                onClick={handleClose}
                className="font-mono text-[11px] text-muted hover:text-fg px-2 py-0.5 rounded-[4px] bg-surface border border-border-subtle cursor-pointer"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2 dossier-scrollbar">
              {filteredCommands.length === 0 ? (
                <div className="py-10 text-center text-muted font-mono text-[12px]">
                  No matching commands
                </div>
              ) : (
                categories.map((cat) => {
                  const itemsInCat = filteredCommands.filter((c) => c.category === cat);
                  if (itemsInCat.length === 0) return null;

                  return (
                    <div key={cat} className="mb-3 last:mb-0">
                      <div className="px-3 py-1 font-mono text-[11px] uppercase tracking-[0.09em] text-muted">
                        {cat}
                      </div>
                      <div className="space-y-0.5 mt-1">
                        {itemsInCat.map((item) => {
                          const flatIndex = filteredCommands.indexOf(item);
                          const isSelected = flatIndex === selectedIndex;

                          return (
                            <button
                              key={item.id}
                              onClick={item.action}
                              onMouseEnter={() => setSelectedIndex(flatIndex)}
                              className={`w-full flex items-center justify-between px-3 py-2 rounded-[4px] font-sans text-[13px] transition-colors text-left cursor-pointer ${
                                isSelected
                                  ? "bg-accent-subtle text-accent font-medium"
                                  : "text-fg hover:bg-surface-2"
                              }`}
                            >
                              <div className="flex items-center gap-2.5 truncate">
                                {item.icon}
                                <span className="truncate">{item.title}</span>
                              </div>
                              {isSelected && (
                                <CornerDownLeft className="w-3.5 h-3.5 text-accent shrink-0 ml-2" />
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

            <div className="px-4 py-2 bg-surface-2 border-t border-border-subtle flex items-center justify-between font-mono text-[11px] text-muted select-none">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>ESC Close</span>
              </div>
              <span>COMMAND MENU</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
