import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-base text-fg flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full p-8 bg-surface border border-border rounded-[4px]">
        <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-muted mb-3">
          ERROR 404 — NOT FOUND
        </p>

        <h1 className="font-sans text-fg mb-3">404</h1>

        <p className="font-sans text-[14px] text-muted mb-8 leading-[1.6]">
          The requested page does not exist in this portfolio.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-accent hover:bg-accent-hover text-on-accent rounded-[4px] font-mono text-[12px] font-medium uppercase tracking-[0.06em] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to home</span>
        </Link>
      </div>
    </div>
  );
}
