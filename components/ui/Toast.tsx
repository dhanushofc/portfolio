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
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed bottom-6 right-6 z-50 pointer-events-none"
          data-print="hide"
        >
          <div className="flex items-center gap-3 px-4 py-3 bg-surface border border-border text-fg rounded-[4px] font-mono text-[12px] max-w-md">
            {type === "success" && <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />}
            {type === "info" && <Info className="w-4 h-4 text-accent shrink-0" />}
            {type === "warning" && <AlertTriangle className="w-4 h-4 text-muted shrink-0" />}
            <span className="leading-snug">{message}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
