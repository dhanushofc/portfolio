import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ExecutiveDossier from "@/components/ExecutiveDossier";
import PrintButton from "@/components/PrintButton";
import { profileData } from "@/data/profile";

export const metadata: Metadata = {
  title: `${profileData.name} — AI/ML Engineer`,
  description:
    "Printable technical resume of Dhanush Ginkala covering INCOIS SST forecasting, Skillbanc contributions, projects, education, and skills.",
  alternates: {
    canonical: "https://portfolio-eta-woad-62.vercel.app/resume",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-base text-fg">
      <div
        data-print="hide"
        className="border-b border-border-subtle bg-surface"
      >
        <div className="max-w-[1080px] mx-auto px-5 md:px-6 h-14 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.09em] text-muted hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to dossier</span>
          </Link>
          <PrintButton />
        </div>
      </div>

      <main className="max-w-[820px] mx-auto px-5 md:px-6 py-8 md:py-12 print:max-w-none print:p-0">
        <div className="bg-surface border border-border rounded-[4px] p-6 md:p-8 print:bg-base print:border-0 print:p-0">
          <ExecutiveDossier />
        </div>
      </main>
    </div>
  );
}
