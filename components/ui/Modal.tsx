"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, title, subtitle, children }: ModalProps) {
  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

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
            className="fixed inset-0 bg-ctp-crust/80 backdrop-blur-md"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative w-full max-w-3xl max-h-[85vh] bg-ctp-base border-2 border-ctp-surface1 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10 manga-border"
          >
            {/* Corner Bracket Accents */}
            <span className="absolute top-2 left-2 text-[10px] font-mono text-ctp-sky select-none pointer-events-none">┌</span>
            <span className="absolute top-2 right-2 text-[10px] font-mono text-ctp-sky select-none pointer-events-none">┐</span>
            <span className="absolute bottom-2 left-2 text-[10px] font-mono text-ctp-sky select-none pointer-events-none">└</span>
            <span className="absolute bottom-2 right-2 text-[10px] font-mono text-ctp-sky select-none pointer-events-none">┘</span>

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-ctp-surface1/60 bg-ctp-mantle/80">
              <div>
                {subtitle && (
                  <span className="font-mono text-[10px] uppercase text-ctp-pink tracking-widest block">
                    {subtitle}
                  </span>
                )}
                <h3 className="font-display text-lg font-bold text-ctp-text">{title}</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 text-ctp-subtext0 hover:text-ctp-text hover:bg-ctp-surface0 rounded-lg transition-colors cursor-pointer"
                title="Close Modal (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(85vh-120px)] manga-scrollbar">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
