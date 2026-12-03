"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";
import DucksyLink from "@/components/DucksyLink";
import GenerativeCascade from "@/components/GenerativeCascade";
import MorphingGreeting from "@/components/MorphingGreeting";
import PixelatedPortrait from "@/components/PixelatedPortrait";
import { projects, publications, reels } from "@/data";
import type { BlogPostItem } from "@/lib/blogs";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Play,
  Youtube,
} from "lucide-react";

const LAB_ACCENT = "#0A0A0A";
const ABOUT_PREVIEW_COUNT = 3;

type ActiveTab = "about" | "projects" | "reels";

const FOCUS_AREAS = [
  "HUMAN-AI INTERACTION",
  "AGENTIC SYSTEMS",
  "EDGE & MULTIMODAL AI",
];

const NEWS_ITEMS = [
  {
    date: "May 2026",
    text: "Joined Google Developer Group (GDG) Bangkok as Content Creator.",
    href: "https://gdgbangkok.dev/",
  },
  {
    date: "Feb 2026",
    text: "Built Ducksy (MCP desktop AI companion) at Gemini 3 Hackathon & named Google Student Ambassador.",
    href: "https://ducksy-gemini-3-hackathon-2026-duck.vercel.app/",
  },
  {
    date: "Aug 2025",
    text: "Served as Lead Teaching Assistant for KMITL Computer Science Pre-Degree & CS PROF DEV programs.",
  },
];

const TAB_ITEMS: Array<{ id: ActiveTab; label: string }> = [
  { id: "about", label: "ABOUT" },
  { id: "projects", label: "PROJECTS" },
  { id: "reels", label: "REELS" },
];

interface HomeClientProps {
  blogs: BlogPostItem[];
}

export default function HomeClient({ blogs }: HomeClientProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>("about");
  const [newsOpen, setNewsOpen] = useState(false);

  const selectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const themeVars = {
    "--background": "#FFFFFF",
    "--foreground": "#0A0A0A",
    "--card": "#F6F6F6",
    "--border": "#E5E5E5",
    "--muted": "#666666",
    "--lab-accent": LAB_ACCENT,
  } as CSSProperties;

  return (
    <div
      style={themeVars}
      className="relative min-h-screen bg-background text-foreground font-swiss overflow-x-clip"
    >
      <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20 flex flex-col lg:flex-row gap-10 lg:gap-20 xl:gap-28">
        {/* Left Sticky Sidebar */}
        <aside className="relative z-10 w-full lg:w-[250px] xl:w-[275px] shrink-0 lg:sticky lg:top-0 lg:h-dvh flex flex-col justify-between pt-8 lg:py-14">
          <div>
            {/* Identity */}
            <div className="mb-5">
              <div className="flex items-baseline justify-between gap-2">
                <button
                  type="button"
                  onClick={() => selectTab("about")}
                  className="text-xl sm:text-[22px] font-semibold tracking-tight text-foreground hover:opacity-80 transition-opacity cursor-pointer text-left"
                >
                  Nachapat Iamphuang
                </button>
              </div>
            </div>

            {/* Portrait + Mobile Nav Row */}
            <div className="flex flex-row lg:flex-col items-center lg:items-stretch gap-5 lg:gap-0">
              <PixelatedPortrait
                src="/portrait.png"
                alt="Nachapat 'Sean' Iamphuang"
                minBlocks={190}
                durationMs={620}
                className="w-40 sm:w-42 lg:w-full aspect-[4/5] shrink-0"
              />

              {/* Mobile Navigation */}
              <nav
                aria-label="Primary Navigation"
                className="flex flex-col gap-2 lg:hidden font-swiss text-[11px] tracking-[0.15em] uppercase"
              >
                {TAB_ITEMS.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectTab(item.id)}
                      className={`transition-colors text-left cursor-pointer w-fit ${
                        isActive
                          ? "text-foreground font-bold"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
                <Link
                  href="/blogs"
                  className="text-muted hover:text-foreground transition-colors inline-flex items-center gap-1.5 w-fit"
                >
                  <span>BLOG</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
                <Link
                  href="/cv"
                  className="text-muted hover:text-foreground transition-colors inline-flex items-center gap-1.5 w-fit"
                >
                  <span>CV</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </nav>
            </div>

            {/* Desktop Vertical Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex flex-col gap-2.5 mt-10 font-swiss text-[11px] tracking-[0.16em] uppercase"
            >
              {TAB_ITEMS.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectTab(item.id)}
                    className={`transition-colors text-left w-fit cursor-pointer ${
                      isActive
                        ? "text-foreground font-bold"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <Link
                href="/blogs"
                className="text-muted hover:text-foreground transition-colors inline-flex items-center gap-1.5 w-fit"
              >
                <span>BLOG</span>
              </Link>
              <Link
                href="/cv"
                className="text-muted hover:text-foreground transition-colors inline-flex items-center gap-1.5 w-fit"
              >
                <span>CV</span>
              </Link>
            </nav>
          </div>

          {/* Sidebar Bottom: Socials & Copyright */}
          <div className="hidden lg:flex flex-col items-start gap-2.5 pt-6 border-t border-border/80">
            <div className="flex items-center gap-4 text-muted">
              <a
                href="https://www.linkedin.com/in/nachapati/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="hover:text-foreground transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/SeanNachapat"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="hover:text-foreground transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/seanst._"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="hover:text-foreground transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/@seanst"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="hover:text-foreground transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="mailto:sean@seanstlab.com"
                aria-label="Email"
                className="hover:text-foreground transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
            <p className="font-swiss text-[10px] tracking-[0.06em] text-muted/85">
              © 2026 NACHAPAT IAMPHUANG
            </p>
          </div>
        </aside>

        {/* Main Content Column */}
        <main className="relative z-10 flex-1 min-w-0 pb-16 lg:py-14 space-y-12">
          {activeTab === "about" && (
            <div className="space-y-12 animate-fadeIn">
              {/* Hero & Bio */}
              <section id="about">
                <div className="flex items-start justify-between gap-6">
                  <h1 className="text-2xl sm:text-3xl xl:text-[2.1rem] leading-[1.28] font-semibold tracking-[-0.02em] text-foreground max-w-3xl">
                    <MorphingGreeting />, I&apos;m Sean.{" "}
                    <span className="font-normal text-muted/75">
                      A CS student &amp; builder designing AI systems and
                      creative tools.
                    </span>
                  </h1>

                  <div
                    className="shrink-0 w-14 sm:w-20 pt-0.5 text-foreground"
                  >
                    <GenerativeCascade
                      columns={5}
                      rows={4}
                      cellSize={20}
                      seed={Math.ceil(Math.random() * 70921)}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Bio Copy */}
                <div className="mt-7 text-[15px] sm:text-base leading-[1.7] text-foreground/90 max-w-4xl space-y-4">
                  <p>
                    I&apos;m a 2nd-year Computer Science student, researcher,
                    and Lead Teaching Assistant at{" "}
                    <a
                      href="https://www.kmitl.ac.th/"
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-foreground/35 underline-offset-4 font-medium text-foreground hover:decoration-[var(--lab-accent)] transition-colors inline-flex items-center align-middle gap-1 pb-1"
                    >
                      <img
                        src="/kmitllogo.png"
                        alt="KMITL Logo"
                        width={20}
                        height={20}
                      />
                      KMITL
                    </a>
                    , and a Content Creator at{" "}
                    <a
                      href="https://gdgbangkok.dev/"
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-foreground/35 underline-offset-4 font-medium text-foreground hover:decoration-[var(--lab-accent)] transition-colors inline-flex items-center align-middle gap-1 pb-1"
                    >
                      <img
                        src="/gdglogo.png"
                        alt="GDG Logo"
                        width={20}
                        height={20}
                      />
                      Google Developer Group Bangkok
                    </a>
                    .
                  </p>

                  <p>
                    I combine my background in creative media with systems
                    engineering to research{" "}
                    <strong className="font-semibold text-foreground">
                      human–AI interaction, agentic systems, and edge multimodal
                      AI
                    </strong>{" "}
                    — from IoT anomaly-detection pipelines and self-hosted
                    infrastructure to ambient desktop AI companions like{" "}
                    <DucksyLink
                      href="https://ducksy-gemini-3-hackathon-2026-duck.vercel.app/"
                      className="underline decoration-foreground/35 underline-offset-4 font-medium text-foreground hover:decoration-[var(--lab-accent)] transition-colors"
                    >
                      Ducksy
                    </DucksyLink>
                    .
                  </p>

                  {/* Research Focus Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {FOCUS_AREAS.map((area) => (
                      <span
                        key={area}
                        className="font-swiss text-[10px] sm:text-[11px] tracking-[0.1em] uppercase px-2.5 py-1 border border-foreground/30 text-foreground/90 bg-background rounded-md"
                      >
                        {area}
                      </span>
                    ))}
                  </div>

                  <p className="text-sm sm:text-[15px] text-foreground/80 pt-2">
                    Outside code, I love filming, editing, and documenting
                    builds on Instagram{" "}
                    <a
                      href="https://www.instagram.com/seanst._"
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-foreground/35 underline-offset-4 font-medium text-foreground hover:decoration-[var(--lab-accent)] transition-colors"
                    >
                      @seanst._
                    </a>
                  </p>
                </div>

                {/* Expandable Updates Bar */}
                <div className="mt-8 bg-card border border-border overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setNewsOpen((prev) => !prev)}
                    aria-expanded={newsOpen}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-4 text-left text-xs sm:text-sm hover:bg-foreground/[0.03] transition-colors cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span className="font-swiss text-[11px] uppercase tracking-[0.08em] shrink-0 font-semibold text-muted">
                        {NEWS_ITEMS[0].date}
                      </span>
                      <span className="text-foreground/90 truncate">
                        {NEWS_ITEMS[0].text}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-muted shrink-0 transition-transform duration-200 ${
                        newsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {newsOpen && (
                    <div className="px-4 pb-3.5 pt-2 border-t border-border space-y-2.5 text-xs sm:text-sm animate-fadeIn">
                      {NEWS_ITEMS.slice(1).map((item) => (
                        <div
                          key={`${item.date}-${item.text}`}
                          className="flex items-baseline gap-4"
                        >
                          <span className="font-swiss text-[11px] uppercase tracking-[0.06em] text-muted shrink-0 w-[68px]">
                            {item.date}
                          </span>
                          {item.href ? (
                            item.href.startsWith("/") ? (
                              <Link
                                href={item.href}
                                className="text-foreground/85 hover:underline underline-offset-2"
                              >
                                {item.text}
                              </Link>
                            ) : (
                              <a
                                href={item.href}
                                target="_blank"
                                rel="noreferrer"
                                className="text-foreground/85 hover:underline underline-offset-2"
                              >
                                {item.text}
                              </a>
                            )
                          ) : (
                            <span className="text-foreground/85">
                              {item.text}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>

              {/* 01 // Publications */}
              <section>
                <div className="flex items-center justify-between pb-2.5 mb-4 border-b border-border">
                  <div className="flex items-center gap-3">
                    <span className="font-lab-swiss text-[11px] font-bold text-muted">
                      01
                    </span>
                    <h2 className="font-lab-swiss text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
                      Publications
                    </h2>
                  </div>
                </div>

                {publications.length === 0 ? (
                  <div className="px-5 py-6 text-sm text-muted text-center">
                    <p className="text-foreground/85 font-medium">
                      No publications listed yet. <span>(Ｔ▽Ｔ)</span>
                    </p>
                    <p className="text-xs text-muted mt-1.5 max-w-md mx-auto leading-relaxed">
                      Looking for undergraduate research opportunities and lab
                      collaborations in human–AI interaction, agentic systems,
                      and edge multimodal AI.{" "}
                      <a
                        href="mailto:sean@seanstlab.com"
                        className="underline underline-offset-2 text-foreground hover:text-muted transition-colors"
                      >
                        Get in touch
                      </a>{" "}
                      or view my{" "}
                      <Link
                        href="/cv"
                        className="underline underline-offset-2 text-foreground hover:text-muted transition-colors"
                      >
                        CV
                      </Link>
                      .
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4 text-sm leading-relaxed text-foreground/90">
                    {publications.map((pub) => (
                      <article key={pub.id} className="group">
                        <div className="flex flex-row items-baseline justify-between gap-4">
                          <span className="text-foreground font-medium">
                            {pub.paperUrl ? (
                              <a
                                href={pub.paperUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="hover:underline underline-offset-2"
                              >
                                {pub.title}
                              </a>
                            ) : (
                              pub.title
                            )}
                          </span>
                          <span className="font-swiss text-xs text-muted text-right shrink-0">
                            {pub.venue}
                          </span>
                        </div>
                        <p className="text-xs text-muted mt-0.5">
                          {pub.authors.join(", ")}
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}

          {/* Full Selected Works View (Sidebar: PROJECTS) */}
          {activeTab === "projects" && (
            <section className="animate-fadeIn">
              <div className="flex items-center justify-between pb-3 mb-8 border-b border-border">
                <div className="flex items-center gap-3">
                  <span className="font-swiss text-[11px] font-bold text-muted">
                    01
                  </span>
                  <h1 className="font-swiss text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
                    Selected Works ({projects.length})
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() => selectTab("about")}
                  className="font-swiss text-[11px] uppercase tracking-[0.1em] text-muted hover:text-foreground transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>About</span>
                </button>
              </div>

              <div className="space-y-10">
                {projects.map((project) => (
                  <article
                    key={project.id}
                    className="group flex flex-col sm:flex-row gap-6 lg:gap-8 items-start"
                  >
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full sm:w-72 md:w-80 xl:w-96 aspect-[16/10] shrink-0 overflow-hidden border border-border bg-card block"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-300"
                      />
                    </a>

                    <div className="flex-1 min-w-0">
                      <div className="font-swiss flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] uppercase tracking-[0.1em] text-muted">
                        <span>{project.year}</span>
                      </div>

                      <h2 className="mt-1.5 text-lg font-semibold leading-snug text-foreground">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="group-hover:underline underline-offset-4 decoration-[var(--lab-accent)]"
                        >
                          {project.title}
                        </a>
                      </h2>

                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {project.description || project.shortDescription}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="font-swiss inline-flex items-center gap-1 text-foreground hover:text-[var(--lab-accent)] transition-colors font-medium"
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" />
                          <span>Project</span>
                        </a>

                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-swiss text-[10px] uppercase tracking-[0.06em] px-1.5 py-0.5 border border-border text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Full Reels View (Sidebar: REELS) */}
          {activeTab === "reels" && (
            <section className="animate-fadeIn">
              <div className="flex items-center justify-between pb-3 mb-8 border-b border-border">
                <div className="flex items-center gap-3">
                  <span className="font-swiss text-[11px] font-bold text-muted">
                    02
                  </span>
                  <h1 className="font-swiss text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
                    Reels &amp; Media ({reels.length})
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() => selectTab("about")}
                  className="font-swiss text-[11px] uppercase tracking-[0.1em] text-muted hover:text-foreground transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>About</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {reels.map((reel) => {
                  const href =
                    reel.link ||
                    (reel.videoId ? `https://youtu.be/${reel.videoId}` : "#");
                  const thumb = reel.videoId
                    ? `https://i.ytimg.com/vi/${reel.videoId}/hqdefault.jpg`
                    : undefined;

                  return (
                    <a
                      key={reel.id}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="group block"
                    >
                      {thumb && (
                        <div className="relative w-full aspect-video overflow-hidden border border-border bg-card mb-2.5">
                          <img
                            src={thumb}
                            alt={reel.title}
                            className="w-full h-full object-cover grayscale-[35%] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-300"
                          />
                          <div className="absolute inset-0 bg-black/15 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                            <span className="w-8 h-8 flex items-center justify-center bg-foreground text-white transition-transform group-hover:scale-105">
                              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                            </span>
                          </div>
                        </div>
                      )}
                      <div className="flex items-baseline justify-between gap-2">
                        <h2 className="text-sm font-semibold text-foreground group-hover:underline underline-offset-2 decoration-[var(--lab-accent)] truncate">
                          {reel.title}
                        </h2>
                        {reel.year && (
                          <span className="font-swiss text-[11px] text-muted shrink-0">
                            {reel.year}
                          </span>
                        )}
                      </div>
                      {reel.description && (
                        <p className="text-xs text-muted mt-0.5 line-clamp-2">
                          {reel.description}
                        </p>
                      )}
                    </a>
                  );
                })}
              </div>
            </section>
          )}

          {/* Footer & Live Visitor / Time Telemetry */}
          <div className="pt-2 border-t border-border">
            <Footer showConnect={false} />
          </div>
        </main>
      </div>
    </div>
  );
}
