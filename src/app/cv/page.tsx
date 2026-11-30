import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";

export const metadata: Metadata = {
  title: "CV",
  description: "Curriculum Vitae of Nachapat Iamphuang (Sean).",
};

const CV_PATH = "/Nachapat_I_CV.pdf";

export default function CvPage() {
  return (
    <main className="h-dvh w-full flex flex-col font-mono bg-background text-foreground overflow-hidden">
      <header className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-foreground/15 text-xs shrink-0">
        <Link
          href="/"
          className="text-muted hover:text-foreground transition-colors inline-flex items-center gap-1"
        >
          ← back
        </Link>

        <span className="text-foreground font-medium tracking-tight">
          Nachapat_I_CV.pdf
        </span>

        <div className="flex items-center gap-4">
          <a
            href={CV_PATH}
            target="_blank"
            rel="noreferrer"
            className="text-muted hover:text-foreground transition-colors inline-flex items-center gap-1"
          >
            open
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={CV_PATH}
            download="Nachapat_I_CV.pdf"
            className="text-foreground font-medium underline underline-offset-4 hover:text-muted transition-colors inline-flex items-center gap-1"
          >
            <Download className="w-3.5 h-3.5" />
            download
          </a>
        </div>
      </header>

      <object
        data={CV_PATH}
        type="application/pdf"
        aria-label="Nachapat Iamphuang Curriculum Vitae"
        className="w-full flex-1 block bg-neutral-900/5"
      >
        <div className="flex flex-col items-center justify-center h-full gap-4 p-8 text-center">
          <p className="text-sm text-foreground/80 max-w-sm">
            Your browser does not support inline PDF viewing.
          </p>
          <div className="flex items-center gap-4 text-xs">
            <a
              href={CV_PATH}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 font-medium text-foreground hover:text-muted transition-colors inline-flex items-center gap-1"
            >
              Open PDF
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={CV_PATH}
              download="Nachapat_I_CV.pdf"
              className="underline underline-offset-4 font-medium text-foreground hover:text-muted transition-colors inline-flex items-center gap-1"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </a>
          </div>
        </div>
      </object>
    </main>
  );
}
