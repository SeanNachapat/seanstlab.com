"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface PixelatedPortraitProps {
  src: string;
  alt: string;
  className?: string;
  /** Number of horizontal pixel blocks in the idle B&W pixelated state */
  minBlocks?: number;
  /** Maximum horizontal pixel blocks right before handoff to native HD */
  maxBlocks?: number;
  /** Morph animation duration in ms */
  durationMs?: number;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function clampByte(v: number): number {
  return v < 0 ? 0 : v > 255 ? 255 : v;
}

export default function PixelatedPortrait({
  src,
  alt,
  className = "",
  minBlocks = 26,
  maxBlocks = 150,
  durationMs = 580,
}: PixelatedPortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offscreenRef = useRef<HTMLCanvasElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  const progressRef = useRef(0);
  const targetRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const [isHovered, setIsHovered] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);

  const drawFrame = (rawProgress: number) => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const img = imageRef.current;
    if (!canvas || !container || !img || !img.naturalWidth) return;

    const rect = container.getBoundingClientRect();
    const boxW = Math.max(1, Math.round(rect.width));
    const boxH = Math.max(1, Math.round(rect.height));

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetCanvasW = Math.round(boxW * dpr);
    const targetCanvasH = Math.round(boxH * dpr);

    if (canvas.width !== targetCanvasW || canvas.height !== targetCanvasH) {
      canvas.width = targetCanvasW;
      canvas.height = targetCanvasH;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Fade canvas out smoothly over the final 25% so the native Retina HD <Image> takes over seamlessly
    const canvasOpacity =
      rawProgress <= 0.72 ? 1 : Math.max(0, 1 - (rawProgress - 0.72) / 0.28);
    canvas.style.opacity = String(canvasOpacity);

    if (canvasOpacity <= 0.001) return;

    const eased = easeInOutCubic(rawProgress);

    // Exponentially increase pixel grid density during morph for a crisp progressive de-pixelation feel
    const pixelW = Math.max(
      minBlocks,
      Math.round(minBlocks * Math.pow(maxBlocks / minBlocks, eased))
    );
    const pixelH = Math.max(1, Math.round((pixelW * boxH) / boxW));

    if (!offscreenRef.current) {
      offscreenRef.current = document.createElement("canvas");
    }
    const offCanvas = offscreenRef.current;
    if (offCanvas.width !== pixelW || offCanvas.height !== pixelH) {
      offCanvas.width = pixelW;
      offCanvas.height = pixelH;
    }

    const offCtx = offCanvas.getContext("2d", { willReadFrequently: true });
    if (!offCtx) return;

    // Match CSS `object-cover object-top` crop exactly
    const imgW = img.naturalWidth;
    const imgH = img.naturalHeight;
    const imgAspect = imgW / imgH;
    const boxAspect = boxW / boxH;

    let sx = 0;
    let sy = 0;
    let sw = imgW;
    let sh = imgH;

    if (imgAspect > boxAspect) {
      sw = imgH * boxAspect;
      sx = (imgW - sw) / 2;
    } else {
      sh = imgW / boxAspect;
      sy = 0;
    }

    offCtx.imageSmoothingEnabled = true;
    offCtx.clearRect(0, 0, pixelW, pixelH);
    offCtx.drawImage(img, sx, sy, sw, sh, 0, 0, pixelW, pixelH);

    // Per-pixel B&W -> Color interpolation (cross-browser safe, including Safari)
    const colorMix = Math.min(1, Math.max(0, (eased - 0.06) / 0.84));
    const frame = offCtx.getImageData(0, 0, pixelW, pixelH);
    const data = frame.data;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const bw = clampByte((lum - 128) * 1.06 + 128);

      data[i] = bw + (r - bw) * colorMix;
      data[i + 1] = bw + (g - bw) * colorMix;
      data[i + 2] = bw + (b - bw) * colorMix;
    }

    offCtx.putImageData(frame, 0, 0);

    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(
      offCanvas,
      0,
      0,
      pixelW,
      pixelH,
      0,
      0,
      canvas.width,
      canvas.height
    );
  };

  useEffect(() => {
    let active = true;
    const img = new window.Image();
    img.src = src;

    const handleLoad = () => {
      if (!active) return;
      imageRef.current = img;
      drawFrame(progressRef.current);
      setCanvasReady(true);
    };

    if (img.complete && img.naturalWidth > 0) {
      handleLoad();
    } else {
      img.addEventListener("load", handleLoad);
    }

    const resizeObserver = new ResizeObserver(() => {
      if (imageRef.current) {
        drawFrame(progressRef.current);
      }
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      active = false;
      img.removeEventListener("load", handleLoad);
      resizeObserver.disconnect();
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, minBlocks, maxBlocks]);

  const animateTo = (nextTarget: number) => {
    targetRef.current = nextTarget;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }
    lastTimeRef.current = performance.now();

    const step = (now: number) => {
      const dt = Math.min(48, now - lastTimeRef.current);
      lastTimeRef.current = now;

      const delta = dt / durationMs;
      const current = progressRef.current;
      const target = targetRef.current;

      if (Math.abs(target - current) <= delta) {
        progressRef.current = target;
        drawFrame(target);
        rafRef.current = null;
        return;
      }

      progressRef.current = current + (target > current ? delta : -delta);
      drawFrame(progressRef.current);
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    animateTo(1);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    animateTo(0);
  };

  const handleClick = () => {
    const next = targetRef.current > 0.5 ? 0 : 1;
    setIsHovered(next === 1);
    animateTo(next);
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className={`relative overflow-hidden bg-white select-none cursor-pointer ${className}`}
      title="Hover to morph to HD color"
    >
      {/* Native Retina HD Color Portrait underneath */}
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="(max-width: 1024px) 128px, 275px"
        className={`object-cover object-top transition-[filter] duration-500 ${
          canvasReady
            ? ""
            : isHovered
              ? "grayscale-0"
              : "grayscale contrast-[1.06]"
        }`}
      />

      {/* Progressive Pixelated B&W -> Color Morph Canvas Overlay */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full block pointer-events-none"
        style={{
          imageRendering: "pixelated",
          opacity: canvasReady ? 1 : 0,
        }}
      />
    </div>
  );
}
