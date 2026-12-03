import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import NotFoundEmoticon from "@/components/NotFoundEmoticon";
import Footer from "@/components/Footer";

export const metadata = {
  title: "404 — Not Found",
};

export default function NotFound() {
  return (
    <main className="min-h-dvh w-full bg-white text-[#0A0A0A] font-swiss flex flex-col justify-between px-6 sm:px-12 py-8 sm:py-10">
      <section className="flex-1 flex flex-col items-center justify-center text-center py-16">
        <NotFoundEmoticon />
        <p className="text-sm sm:text-base text-[#666666] max-w-md mt-3 leading-relaxed">
          The page or resource you&apos;re looking for doesn&apos;t exist or has
          been moved.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-5 font-swiss text-xs uppercase tracking-[0.12em]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0A0A0A] text-white hover:bg-[#0A0A0A]/85 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="font-bold">Return</span>
          </Link>
        </div>
      </section>

      <footer className="w-full max-w-[1600px] mx-auto flex items-center justify-between font-swiss text-[10px]  tracking-[0.1em] uppercase text-[#666666]">
        <span>© 2026 Nachapat Iamphuang</span>
      </footer>
    </main>
  );
}
