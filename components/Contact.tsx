"use client";

import React from "react";
import { Mail, Copy, Check } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./ui/Icons";
import { profileData } from "@/data/profile";
import SectionHeader from "./SectionHeader";

interface ContactProps {
  onCopyEmail: () => void;
  hasCopied?: boolean;
}

export default function Contact({ onCopyEmail, hasCopied = false }: ContactProps) {
  const { links, location, timezone } = profileData;

  return (
    <section id="contact" className="section scroll-mt-24 px-5 md:px-6 max-w-[1080px] mx-auto pb-10">
      <SectionHeader
        number="07"
        label="CONTACT"
        title="Get in Touch"
      />

      <div className="bg-surface border border-border rounded-[4px] p-4 md:p-6 flex flex-col gap-4">
        <p className="text-[16px] leading-[1.6] text-fg max-w-[68ch]">
          Open to full-time AI/ML Engineer roles. Based in {location} · {timezone}; available in Hyderabad or fully remote.
        </p>

        {/* Copy Email Row */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex items-center justify-between gap-3 px-3 py-2 bg-surface-2 border border-border rounded-[4px] max-w-md w-full">
            <span className="font-mono text-[13px] text-fg truncate">
              dhanush4edu@gmail.com
            </span>
            <button
              onClick={onCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent hover:bg-accent-hover text-on-accent rounded-[4px] font-mono text-[11px] font-medium uppercase tracking-[0.06em] transition-colors cursor-pointer shrink-0"
              title="Copy email to clipboard"
            >
              {hasCopied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-border-subtle font-mono text-[13px]">
          <a
            href={links.email}
            className="inline-flex items-center gap-1.5 text-accent hover:text-accent-hover transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Send Email</span>
          </a>

          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-accent hover:text-accent-hover transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </a>

          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-accent hover:text-accent-hover transition-colors"
          >
            <LinkedinIcon className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
}
