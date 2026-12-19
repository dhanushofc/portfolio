"use client";

import React from "react";
import Link from "next/link";
import Modal from "../ui/Modal";
import ExecutiveDossier from "../ExecutiveDossier";
import { Printer, ExternalLink } from "lucide-react";

interface ExecutiveSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ExecutiveSummaryModal({ isOpen, onClose }: ExecutiveSummaryModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Executive Summary"
      subtitle="1-Page Technical Dossier"
    >
      <div className="space-y-5">
        <div
          data-print="hide"
          className="flex flex-wrap items-center justify-between gap-3 p-3 bg-surface-2 rounded-[4px] border border-border-subtle"
        >
          <span className="font-mono text-[12px] text-muted">
            Condensed summary for hiring teams.
          </span>
          <div className="flex items-center gap-2 ml-auto">
            <Link
              href="/resume"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface hover:bg-accent-subtle text-accent border border-border rounded-[4px] font-mono text-[11px] font-medium uppercase tracking-[0.09em] transition-colors"
            >
              <span>Open as page</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-accent hover:bg-accent-hover text-on-accent rounded-[4px] font-mono text-[11px] font-medium uppercase tracking-[0.09em] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        <ExecutiveDossier />
      </div>
    </Modal>
  );
}
