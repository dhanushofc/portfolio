"use client";

import React from "react";
import Modal from "../ui/Modal";
import Badge from "../ui/Badge";
import { CertificationItem } from "@/types/portfolio";
import { Award, ExternalLink, FileText, CheckCircle2 } from "lucide-react";
import Image from "next/image";

interface CertificateModalProps {
  cert: CertificationItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function CertificateModal({ cert, isOpen, onClose }: CertificateModalProps) {
  if (!cert) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={cert.title}
      subtitle={`CREDENTIAL_VERIFICATION // ${cert.issuer}`}
    >
      <div className="space-y-6">
        {/* Top Info Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-ctp-mantle rounded-xl border border-ctp-surface1/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-ctp-blue/15 border border-ctp-blue/30 flex items-center justify-center text-ctp-blue">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-sm text-ctp-text">{cert.issuer}</div>
              {cert.date && (
                <div className="font-mono text-[10px] text-ctp-subtext0">Issued: {cert.date}</div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 font-mono text-[10px] px-2 py-1 bg-ctp-green/10 text-ctp-green border border-ctp-green/30 rounded-md">
              <CheckCircle2 className="w-3 h-3" />
              <span>VERIFIED_CREDENTIAL</span>
            </span>

            {cert.file && (
              <a
                href={cert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-ctp-surface0 hover:bg-ctp-surface1 text-ctp-text border border-ctp-surface1/70 rounded-md font-mono text-[10px] transition-colors"
              >
                <FileText className="w-3 h-3 text-ctp-sky" />
                <span>Open Raw Document</span>
                <ExternalLink className="w-3 h-3 ml-0.5 opacity-70" />
              </a>
            )}
          </div>
        </div>

        {/* Skills Tagged */}
        {cert.skills && cert.skills.length > 0 && (
          <div>
            <div className="font-mono text-[10px] uppercase text-ctp-pink tracking-wider mb-2 font-semibold">
              {"// Competencies & Domains Covered"}
            </div>
            <div className="flex flex-wrap gap-2">
              {cert.skills.map((skill, idx) => (
                <Badge key={idx} variant="primary">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Preview Frame if Image or PDF */}
        {cert.file ? (
          <div className="mt-4 border-2 border-ctp-surface1 rounded-xl overflow-hidden bg-ctp-crust">
            {cert.file.endsWith(".jpg") || cert.file.endsWith(".png") ? (
              <div className="flex justify-center p-4">
                <Image
                  src={cert.file}
                  alt={cert.title}
                  width={600}
                  height={400}
                  className="max-h-[380px] w-auto object-contain rounded-lg shadow-md"
                  unoptimized
                />
              </div>
            ) : (
              <div className="h-[400px] w-full">
                <iframe
                  src={cert.file}
                  title={cert.title}
                  className="w-full h-full border-0"
                />
              </div>
            )}
          </div>
        ) : (
          <div className="p-8 text-center bg-ctp-mantle/60 border border-dashed border-ctp-surface1/80 rounded-xl font-mono text-xs text-ctp-subtext0">
            Official credential certified through {cert.issuer} curriculum standards.
          </div>
        )}
      </div>
    </Modal>
  );
}
