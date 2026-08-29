"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Info, AlertTriangle } from "lucide-react";

export interface ToastProps {
  message: string;
  type?: "success" | "info" | "warning";
  visible: boolean;
  onClose?: () => void;
}

export default function Toast({ message, type = "success", visible }: ToastProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed bottom-6 right-6 z-50 pointer-events-none"
        >
          <div className="flex items-center gap-3 px-4 py-3 bg-ctp-surface0/95 border border-ctp-blue/50 text-ctp-text rounded-xl shadow-2xl backdrop-blur-md font-mono text-xs max-w-md">
            {type === "success" && <CheckCircle2 className="w-4 h-4 text-ctp-green shrink-0" />}
            {type === "info" && <Info className="w-4 h-4 text-ctp-blue shrink-0" />}
            {type === "warning" && <AlertTriangle className="w-4 h-4 text-ctp-peach shrink-0" />}
            <span className="leading-snug">{message}</span>
            <span className="text-[10px] text-ctp-sky font-bold uppercase ml-auto">[OK]</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
