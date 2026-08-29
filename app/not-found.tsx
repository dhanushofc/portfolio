import Link from "next/link";
import { ArrowLeft, AlertOctagon } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-ctp-base bg-screentone text-ctp-text flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full p-8 bg-ctp-crust/90 border-2 border-ctp-red/50 rounded-2xl shadow-2xl manga-border">
        {/* Monospace Error Header */}
        <div className="font-mono text-xs uppercase tracking-widest text-ctp-red mb-4 flex items-center justify-center gap-2">
          <AlertOctagon className="w-4 h-4" />
          <span>SCENE 404 // MISSING_MANUSCRIPT</span>
        </div>

        <h1 className="font-display text-5xl font-extrabold text-ctp-text mb-3">
          404
        </h1>

        <p className="font-sans text-sm text-ctp-subtext0 mb-8 leading-relaxed">
          The requested scene or manuscript sheet does not exist in this archive dossier.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-ctp-blue hover:bg-ctp-sapphire text-ctp-crust rounded-full font-mono text-xs font-bold transition-all duration-200 shadow-lg shadow-ctp-blue/20"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>RETURN TO SCENE 01</span>
        </Link>
      </div>
    </div>
  );
}
