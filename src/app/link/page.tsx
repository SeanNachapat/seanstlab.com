"use client";

import Link from "next/link";
import { socialContacts } from "@/data/socials";
import GenerativeCascade from "@/components/GenerativeCascade";
import {
  Github,
  Linkedin,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  ArrowUpRight,
  ArrowRight,
  Globe,
  FileText,
} from "lucide-react";

function SocialIcon({ id }: { id: string }) {
  const iconClass =
    "w-4 h-4 text-[#666666] group-hover:text-[#0A0A0A] transition-colors shrink-0";
  switch (id) {
    case "github":
      return <Github className={iconClass} />;
    case "linkedin":
      return <Linkedin className={iconClass} />;
    case "instagram":
      return <Instagram className={iconClass} />;
    case "twitter":
      return <Twitter className={iconClass} />;
    case "youtube":
      return <Youtube className={iconClass} />;
    case "email":
      return <Mail className={iconClass} />;
    default:
      return null;
  }
}

export default function LinksPage() {
  return (
    <main className="relative min-h-dvh w-full bg-white text-[#0A0A0A] font-swiss flex flex-col justify-between items-center px-6 py-8 sm:p-10 overflow-hidden">
      {/* Subtle Background Geometric Cascade */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 right-0 z-0 opacity-[0.07] w-64 sm:w-80 rotate-180"
      >
        <GenerativeCascade columns={7} rows={12} cellSize={60} className="w-full" />
      </div>
      {/* Centered Minimal Link Stack (Classic Format, Elevated) */}
      <section className="relative z-10 w-full max-w-[320px] my-auto py-12 animate-fadeIn">
        {/* Compact Identity Row */}
        <div className="flex items-center justify-between gap-3 pb-6 mb-6 border-b border-[#0A0A0A]/15">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="min-w-0">
              <h1 className="text-base font-semibold tracking-tight text-[#0A0A0A] truncate">
                Nachapat I.
              </h1>
              <p className="text-[10px] tracking-[0.12em] uppercase text-[#666666]">
                @seanst._
              </p>
            </div>
          </div>
        </div>

        {/* Primary Links */}
        <div className="flex flex-col pb-3 mb-3 border-b border-[#0A0A0A]/12">
          <Link
            href="/"
            className="group flex items-center gap-3 py-2.5 text-[#0A0A0A] transition-colors"
          >
            <span className="font-lab-mono text-[10px] text-[#666666]/70 w-5 shrink-0">
              00
            </span>
            <Globe className="w-4 h-4 text-[#0A0A0A] shrink-0" />
            <span className="text-sm font-medium group-hover:translate-x-0.5 transition-transform">
              Enter Website
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#666666] group-hover:text-[#0A0A0A] transition-transform group-hover:translate-x-1 ml-auto" />
          </Link>

          <Link
            href="/cv"
            className="group flex items-center gap-3 py-2.5 text-[#0A0A0A] transition-colors"
          >
            <span className="font-lab-mono text-[10px] text-[#666666]/70 w-5 shrink-0">
              01
            </span>
            <FileText className="w-4 h-4 text-[#666666] group-hover:text-[#0A0A0A] transition-colors shrink-0" />
            <span className="text-sm font-medium group-hover:translate-x-0.5 transition-transform">
              Curriculum Vitae
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#666666] group-hover:text-[#0A0A0A] transition-transform group-hover:translate-x-1 ml-auto" />
          </Link>
        </div>

        {/* Social Links */}
        <div className="flex flex-col">
          {socialContacts.map((contact, idx) => (
            <a
              key={contact.id}
              href={contact.url}
              target={contact.url.startsWith("mailto:") ? undefined : "_blank"}
              rel="noreferrer"
              className="group flex items-center gap-3 py-2.5 text-[#0A0A0A] transition-colors"
            >
              <span className="font-lab-mono text-[10px] text-[#666666]/70 w-5 shrink-0">
                {String(idx + 2).padStart(2, "0")}
              </span>
              <SocialIcon id={contact.id} />
              <span className="text-sm font-medium group-hover:translate-x-0.5 transition-transform">
                {contact.name}
              </span>
              <span className="font-lab-mono text-[10px] text-[#666666]/0 group-hover:text-[#666666]/80 transition-colors ml-auto truncate max-w-[110px]">
                {contact.handle}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#666666] group-hover:text-[#0A0A0A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
