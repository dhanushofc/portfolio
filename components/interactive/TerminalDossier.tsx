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
        <div className="text-ctp-subtext0 space-y-1">
          <p className="text-ctp-green font-bold">DHANUSH_GINKALA // SYSTEMS_CLI [Version 2.6.0]</p>
          <p className="text-ctp-subtext1">Type <span className="text-ctp-sky font-bold">help</span> to view available commands or <span className="text-ctp-sky font-bold">exit</span> to close.</p>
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
          <div className="space-y-1 text-xs">
            <p className="text-ctp-mauve font-bold">AVAILABLE COMMANDS:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 font-mono text-[11px]">
              <div><span className="text-ctp-blue font-bold">bio</span> - Display character dossier & education</div>
              <div><span className="text-ctp-blue font-bold">skills</span> - List system loadout & technologies</div>
              <div><span className="text-ctp-blue font-bold">projects</span> - List featured engineering repositories</div>
              <div><span className="text-ctp-blue font-bold">experience</span> - View research and contributor timeline</div>
              <div><span className="text-ctp-blue font-bold">contact</span> - Display direct communication links</div>
              <div><span className="text-ctp-blue font-bold">theme</span> - Toggle light/dark Catppuccin mode</div>
              <div><span className="text-ctp-blue font-bold">clear</span> - Clear terminal buffer</div>
              <div><span className="text-ctp-blue font-bold">exit</span> - Close terminal console</div>
            </div>
          </div>
        );
        break;

      case "bio":
        output = (
          <div className="space-y-2 text-xs">
            <p className="text-ctp-pink font-bold">{profileData.name.toUpperCase()} {"// "} {profileData.roleLine}</p>
            <p className="text-ctp-text">{profileData.bio}</p>
            <div className="text-ctp-subtext0">
              <p><span className="text-ctp-sky">Degree:</span> {profileData.education.degree}</p>
              <p><span className="text-ctp-sky">Institution:</span> {profileData.education.institution}</p>
              <p><span className="text-ctp-sky">Location:</span> {profileData.location} ({profileData.timezone})</p>
            </div>
          </div>
        );
        break;

      case "skills":
        output = (
          <div className="space-y-2 text-xs">
            {profileData.techStack.map((grp, i) => (
              <div key={i}>
                <span className="text-ctp-peach font-bold">{grp.category}:</span>{" "}
                <span className="text-ctp-text">{grp.skills.join(", ")}</span>
              </div>
            ))}
          </div>
        );
        break;

      case "projects":
        output = (
          <div className="space-y-3 text-xs">
            {profileData.projects.map((p, idx) => (
              <div key={idx} className="border-l-2 border-ctp-blue pl-2">
                <div className="text-ctp-mauve font-bold">{p.title} <span className="text-ctp-subtext1 font-normal font-mono">[{p.subtitle}]</span></div>
                <div className="text-ctp-text text-[11px]">{p.description}</div>
                <div className="text-ctp-sky text-[10px] font-mono mt-0.5">Stack: {p.tech.join(" · ")}</div>
              </div>
            ))}
          </div>
        );
        break;

      case "experience":
        output = (
          <div className="space-y-3 text-xs">
            {profileData.experience.map((exp, idx) => (
              <div key={idx} className="border-l-2 border-ctp-mauve pl-2">
                <div className="text-ctp-pink font-bold">{exp.role} @ {exp.company}</div>
                <div className="text-ctp-subtext0 font-mono text-[10px]">{exp.duration}</div>
                <ul className="list-disc list-inside text-ctp-text text-[11px] mt-1 space-y-0.5">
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
          <div className="space-y-1 text-xs font-mono">
            <p><span className="text-ctp-peach">Email:</span> dhanushhyd25@gmail.com</p>
            <p><span className="text-ctp-blue">GitHub:</span> {profileData.links.github}</p>
            <p><span className="text-ctp-blue">LinkedIn:</span> {profileData.links.linkedin}</p>
            <p className="text-ctp-green mt-1">Status: {profileData.availability}</p>
          </div>
        );
        break;

      case "theme":
        const root = document.documentElement;
        const isLight = root.classList.contains("light");
        if (isLight) {
          root.classList.remove("light");
          localStorage.setItem("portfolio-theme", "dark");
          output = <p className="text-ctp-mauve font-mono text-xs">Theme switched to Catppuccin Mocha (Dark).</p>;
        } else {
          root.classList.add("light");
          localStorage.setItem("portfolio-theme", "light");
          output = <p className="text-ctp-peach font-mono text-xs">Theme switched to Catppuccin Latte (Light).</p>;
        }
        break;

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
          <p className="text-ctp-red font-mono text-xs">
            zsh: command not found: {trimmed}. Type <span className="text-ctp-sky">help</span> for available commands.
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
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ctp-crust/85 backdrop-blur-md"
          />

          {/* Terminal Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 15 }}
            transition={{ duration: 0.2 }}
            className={`relative w-full ${
              isMaximized ? "max-w-6xl h-[90vh]" : "max-w-3xl h-[65vh]"
            } bg-ctp-crust/95 border-2 border-ctp-surface1 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10 font-mono manga-border transition-all duration-200`}
          >
            {/* Terminal Titlebar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-ctp-mantle border-b border-ctp-surface1/60 select-none">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-ctp-red/80 cursor-pointer" onClick={onClose} />
                <div className="w-3 h-3 rounded-full bg-ctp-yellow/80 cursor-pointer" onClick={() => setIsMaximized(!isMaximized)} />
                <div className="w-3 h-3 rounded-full bg-ctp-green/80 cursor-pointer" onClick={() => setHistory([])} />
                <span className="ml-2 font-mono text-[11px] text-ctp-subtext0 flex items-center gap-1.5">
                  <TerminalIcon className="w-3.5 h-3.5 text-ctp-mauve" />
                  <span>dhanush@portfolio:~ (zsh)</span>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMaximized(!isMaximized)}
                  className="text-ctp-overlay1 hover:text-ctp-text transition-colors p-1"
                  title={isMaximized ? "Restore size" : "Maximize terminal"}
                >
                  {isMaximized ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={onClose}
                  className="text-ctp-overlay1 hover:text-ctp-text transition-colors p-1"
                  title="Close (Esc)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Terminal Output Body */}
            <div
              onClick={() => inputRef.current?.focus()}
              className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-3 manga-scrollbar cursor-text font-mono text-xs"
            >
              {history.map((log, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex items-center gap-2 text-ctp-subtext1">
                    <span className="text-ctp-green">dhanush@portfolio</span>
                    <span className="text-ctp-pink">:</span>
                    <span className="text-ctp-blue">~</span>
                    <span className="text-ctp-mauve">$</span>
                    <span className="text-ctp-text font-bold">{log.command}</span>
                  </div>
                  <div className="pl-4">{log.output}</div>
                </div>
              ))}

              {/* Active Prompt Input */}
              <div className="flex items-center gap-2 text-ctp-subtext1">
                <span className="text-ctp-green">dhanush@portfolio</span>
                <span className="text-ctp-pink">:</span>
                <span className="text-ctp-blue">~</span>
                <span className="text-ctp-mauve">$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent text-ctp-text focus:outline-none font-mono text-xs caret-ctp-pink"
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
