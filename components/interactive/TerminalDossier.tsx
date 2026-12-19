"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal as TerminalIcon, X, Maximize2, Minimize2 } from "lucide-react";
import { profileData } from "@/data/profile";

interface TerminalDossierProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandLog {
  command: string;
  output: React.ReactNode;
}

export default function TerminalDossier({ isOpen, onClose }: TerminalDossierProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandLog[]>([
    {
      command: "init",
      output: (
        <div className="text-muted space-y-1">
          <p className="text-code-text font-medium">DHANUSH_GINKALA // CLI</p>
          <p>
            Type <span className="text-accent font-medium">help</span> to view available commands or{" "}
            <span className="text-accent font-medium">exit</span> to close.
          </p>
        </div>
      ),
    },
  ]);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isMaximized, setIsMaximized] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    setCmdHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    const parts = trimmed.split(" ");
    const mainCmd = parts[0].toLowerCase();

    let output: React.ReactNode = null;

    switch (mainCmd) {
      case "help":
        output = (
          <div className="space-y-1 text-[12px]">
            <p className="text-code-text font-medium">AVAILABLE COMMANDS:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 font-mono text-[12px] text-muted">
              <div><span className="text-accent font-medium">bio</span> - Profile & education</div>
              <div><span className="text-accent font-medium">skills</span> - Technical stack</div>
              <div><span className="text-accent font-medium">projects</span> - Project list</div>
              <div><span className="text-accent font-medium">research</span> - INCOIS SST benchmark</div>
              <div><span className="text-accent font-medium">experience</span> - Work timeline</div>
              <div><span className="text-accent font-medium">contact</span> - Communication links</div>
              <div><span className="text-accent font-medium">theme</span> - Toggle INK_DARK / INK_LIGHT</div>
              <div><span className="text-accent font-medium">clear</span> - Clear terminal buffer</div>
              <div><span className="text-accent font-medium">exit</span> - Close terminal</div>
            </div>
          </div>
        );
        break;

      case "bio":
        output = (
          <div className="space-y-2 text-[12px]">
            <p className="text-code-text font-medium">
              {profileData.name.toUpperCase()} — {profileData.roleLine}
            </p>
            <p className="text-code-text">{profileData.bio}</p>
            <div className="text-muted">
              <p>Degree: {profileData.education.degree}</p>
              <p>Institution: {profileData.education.institution}</p>
              <p>CGPA: {profileData.education.cgpa} · {profileData.education.graduated}</p>
              <p>Location: {profileData.location} · {profileData.timezone}</p>
            </div>
          </div>
        );
        break;

      case "research":
        output = (
          <div className="space-y-2 text-[12px]">
            <p className="text-code-text font-medium">{profileData.research.title}</p>
            <p className="text-muted">{profileData.research.region}</p>
            <p className="text-code-text">
              Granite-TTM-R2 + PostGain: 0.1196 °C RMSE (slope 0.9436, 5/5 gates) vs. ConvLSTM baseline 0.1417 °C.
            </p>
            <p className="text-muted">Repo: {profileData.research.repoUrl}</p>
          </div>
        );
        break;

      case "skills":
        output = (
          <div className="space-y-1.5 text-[12px]">
            {profileData.techStack.map((grp, i) => (
              <div key={i}>
                <span className="text-muted">{grp.category}:</span>{" "}
                <span className="text-code-text">{grp.skills.join(", ")}</span>
              </div>
            ))}
          </div>
        );
        break;

      case "projects":
        output = (
          <div className="space-y-3 text-[12px]">
            {profileData.projects.map((p, idx) => (
              <div key={idx} className="border-l-2 border-border pl-2">
                <div className="text-code-text font-medium">
                  {p.title} <span className="text-muted font-normal">[{p.subtitle}]</span>
                </div>
                <div className="text-muted">{p.description}</div>
                <div className="text-muted text-[11px] mt-0.5">Stack: {p.tech.join(" · ")}</div>
              </div>
            ))}
          </div>
        );
        break;

      case "experience":
        output = (
          <div className="space-y-3 text-[12px]">
            {profileData.experience.map((exp, idx) => (
              <div key={idx} className="border-l-2 border-border pl-2">
                <div className="text-code-text font-medium">{exp.role} @ {exp.company}</div>
                <div className="text-muted text-[11px]">{exp.duration}</div>
                <ul className="list-disc list-inside text-code-text mt-1 space-y-0.5">
                  {exp.description.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );
        break;

      case "contact":
        output = (
          <div className="space-y-1 text-[12px] font-mono">
            <p><span className="text-muted">Email:</span> dhanush4edu@gmail.com</p>
            <p><span className="text-muted">GitHub:</span> {profileData.links.github}</p>
            <p><span className="text-muted">LinkedIn:</span> {profileData.links.linkedin}</p>
            <p><span className="text-muted">Resume:</span> /resume</p>
          </div>
        );
        break;

      case "theme": {
        const root = document.documentElement;
        const isLight = root.classList.contains("light");
        if (isLight) {
          root.classList.remove("light");
          localStorage.setItem("portfolio-theme", "dark");
          output = <p className="text-code-text text-[12px]">Theme switched to INK_DARK.</p>;
        } else {
          root.classList.add("light");
          localStorage.setItem("portfolio-theme", "light");
          output = <p className="text-code-text text-[12px]">Theme switched to INK_LIGHT.</p>;
        }
        break;
      }

      case "clear":
        setHistory([]);
        setInput("");
        return;

      case "exit":
      case "quit":
        onClose();
        setInput("");
        return;

      default:
        output = (
          <p className="text-muted text-[12px]">
            Command not found: {trimmed}. Type <span className="text-accent">help</span> for available commands.
          </p>
        );
    }

    setHistory((prev) => [...prev, { command: trimmed, output }]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length > 0) {
        const nextIdx = historyIndex === -1 ? cmdHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cmdHistory.length > 0 && historyIndex !== -1) {
        const nextIdx = historyIndex + 1;
        if (nextIdx >= cmdHistory.length) {
          setHistoryIndex(-1);
          setInput("");
        } else {
          setHistoryIndex(nextIdx);
          setInput(cmdHistory[nextIdx]);
        }
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-base/85"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.18 }}
            className={`relative w-full ${
              isMaximized ? "max-w-6xl h-[90vh]" : "max-w-3xl h-[65vh]"
            } bg-code-surface border border-border rounded-[4px] overflow-hidden flex flex-col z-10 font-mono transition-all duration-200`}
          >
            {/* Titlebar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-surface border-b border-border-subtle select-none">
              <div className="flex items-center gap-2 text-[12px] text-muted">
                <TerminalIcon className="w-3.5 h-3.5" />
                <span>dhanush@portfolio:~</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMaximized(!isMaximized)}
                  className="text-muted hover:text-fg transition-colors p-1 cursor-pointer"
                  title={isMaximized ? "Restore size" : "Maximize terminal"}
                  aria-label={isMaximized ? "Restore size" : "Maximize terminal"}
                >
                  {isMaximized ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={onClose}
                  className="text-muted hover:text-fg transition-colors p-1 cursor-pointer"
                  title="Close (Esc)"
                  aria-label="Close terminal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div
              onClick={() => inputRef.current?.focus()}
              className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-3 dossier-scrollbar cursor-text font-mono text-[12px] text-code-text"
            >
              {history.map((log, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex items-center gap-1.5 text-muted">
                    <span className="text-accent">dhanush@portfolio</span>
                    <span>:</span>
                    <span>~$</span>
                    <span className="text-code-text font-medium">{log.command}</span>
                  </div>
                  <div className="pl-4">{log.output}</div>
                </div>
              ))}

              <div className="flex items-center gap-1.5 text-muted">
                <span className="text-accent">dhanush@portfolio</span>
                <span>:</span>
                <span>~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent text-code-text focus:outline-none font-mono text-[12px]"
                  autoFocus
                  spellCheck={false}
                />
              </div>
              <div ref={terminalEndRef} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
