"use client";

import { useEffect, useRef } from "react";

interface DuckParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  spin: number;
  life: number;
  maxLife: number;
}

interface DucksyLinkProps {
  href: string;
  className?: string;
  children: React.ReactNode;
}

export default function DucksyLink({
  href,
  className = "",
  children,
}: DucksyLinkProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<DuckParticle[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastBurstRef = useRef<number>(0);

  const ensureCanvas = () => {
    if (canvasRef.current) return canvasRef.current;

    const canvas = document.createElement("canvas");
    canvas.style.position = "fixed";
    canvas.style.inset = "0";
    canvas.style.width = "100vw";
    canvas.style.height = "100vh";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "9999";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    canvasRef.current = canvas;
    return canvas;
  };

  const cleanupCanvas = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (canvasRef.current) {
      canvasRef.current.remove();
      canvasRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      particlesRef.current = [];
      cleanupCanvas();
    };
  }, []);

  const startLoop = () => {
    if (rafRef.current !== null) return;

    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(32, now - lastTime) / 16.667;
      lastTime = now;

      const canvas = canvasRef.current;
      if (!canvas) {
        rafRef.current = null;
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      const targetW = Math.round(width * dpr);
      const targetH = Math.round(height * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        cleanupCanvas();
        return;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const alive: DuckParticle[] = [];

      for (const p of particlesRef.current) {
        p.life += dt;
        if (p.life >= p.maxLife) continue;

        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= Math.pow(0.985, dt);
        p.vy += 0.34 * dt; // Gravity
        p.rotation += p.spin * dt;

        const progress = p.life / p.maxLife;
        const popScale = progress < 0.12 ? 0.5 + (progress / 0.12) * 0.5 : 1;
        const alpha =
          progress < 0.7 ? 1 : Math.max(0, 1 - (progress - 0.7) / 0.3);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(popScale, popScale);
        ctx.font = `${p.size}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("🦆", 0, 0);
        ctx.restore();

        alive.push(p);
      }

      particlesRef.current = alive;

      if (alive.length > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        cleanupCanvas();
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const triggerDuckBurst = () => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const now = performance.now();
    if (now - lastBurstRef.current < 320) return;
    lastBurstRef.current = now;

    const el = linkRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    ensureCanvas();

    const count = 16;
    for (let i = 0; i < count; i++) {
      // Spread in an energetic upward/outward explosion cone
      const angle =
        -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.45;
      const speed = 4.2 + Math.random() * 6.4;

      particlesRef.current.push({
        x: originX + (Math.random() - 0.5) * rect.width * 0.6,
        y: originY + (Math.random() - 0.5) * 6,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        size: 16 + Math.random() * 12,
        rotation: (Math.random() - 0.5) * 0.8,
        spin: (Math.random() - 0.5) * 0.16,
        life: 0,
        maxLife: 58 + Math.random() * 28,
      });
    }

    startLoop();
  };

  return (
    <a
      ref={linkRef}
      href={href}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={triggerDuckBurst}
      className={className}
    >
      {children}
    </a>
  );
}
