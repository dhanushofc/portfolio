"use client";

import { useState, useCallback } from "react";

export function useClipboard(timeout = 2500) {
  const [copied, setCopied] = useState(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copy = useCallback(
    async (text: string) => {
      try {
        if (navigator?.clipboard) {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setCopiedText(text);
          setTimeout(() => {
            setCopied(false);
            setCopiedText(null);
          }, timeout);
          return true;
        }
        return false;
      } catch (err) {
        console.error("Failed to copy text:", err);
        return false;
      }
    },
    [timeout]
  );

  return { copy, copied, copiedText };
}
