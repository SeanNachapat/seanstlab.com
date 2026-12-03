"use client";

import { useEffect, useRef, useState } from "react";

// Add or edit greetings here
export const GREETINGS: Array<{ text: string; lang: string }> = [
  { text: "Hey", lang: "English" },
  { text: "สวัสดี", lang: "Thai" },
  { text: "Hej", lang: "Swedish" },
  { text: "こんにちは", lang: "Japanese" },
  { text: "안녕", lang: "Korean" },
  { text: "Salut", lang: "French" },
  { text: "Hola", lang: "Spanish" },
  { text: "Hallo", lang: "German" },
  { text: "Ciao", lang: "Italian" },
  { text: "你好", lang: "Chinese" },
];

// Duplicate first entry at end for seamless wrap-around
const REEL_ITEMS = [...GREETINGS, GREETINGS[0]];
const COUNT = GREETINGS.length;

const MAX_VELOCITY = 11.5; // words per second at full spin
const ACCEL_RATE = 9.0; // spool-up responsiveness
const SPRING_STIFFNESS = 34; // smooth spring deceleration into landed slot
const SPRING_DAMPING = 9.6; // near-critical damping with subtle mechanical settle

type ReelMode = "idle" | "spinning" | "landing";

export default function MorphingGreeting() {
  const [landedIndex, setLandedIndex] = useState(0);

  const wrapperRef = useRef<HTMLSpanElement>(null);
  const stripRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const widthsRef = useRef<number[]>([]);
  const rowHeightRef = useRef<number>(0);
  const currentWidthRef = useRef<number | null>(null);

  const modeRef = useRef<ReelMode>("idle");
  const posRef = useRef<number>(0);
  const velRef = useRef<number>(0);
  const targetRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const burstTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const measure = () => {
    const widths: number[] = [];
    let rowH = 0;

    for (let i = 0; i < COUNT; i++) {
      const el = itemRefs.current[i];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      widths[i] = Math.ceil(rect.width);
      if (rowH === 0 && rect.height > 0) {
        rowH = rect.height;
      }
    }

    if (widths.length === COUNT) {
      widthsRef.current = widths;
    }
    if (rowH > 0) {
      rowHeightRef.current = rowH;
    }

    // Apply initial exact width & transform without jump
    const idx = ((Math.round(posRef.current) % COUNT) + COUNT) % COUNT;
    const w = widthsRef.current[idx];
    if (w && wrapperRef.current && modeRef.current === "idle") {
      currentWidthRef.current = w;
      wrapperRef.current.style.width = `${w}px`;
    }
    if (stripRef.current && rowHeightRef.current > 0) {
      const wrapped = ((posRef.current % COUNT) + COUNT) % COUNT;
      stripRef.current.style.transform = `translate3d(0, ${-wrapped * rowHeightRef.current}px, 0)`;
    }
  };

  useEffect(() => {
    measure();

    const onResize = () => measure();
    window.addEventListener("resize", onResize);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure);
    }

    return () => {
      window.removeEventListener("resize", onResize);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      if (burstTimeoutRef.current !== null) {
        clearTimeout(burstTimeoutRef.current);
      }
    };
  }, []);

  const stopLoop = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const renderFrame = (dt: number) => {
    const strip = stripRef.current;
    const wrapper = wrapperRef.current;
    const rowH = rowHeightRef.current;
    const widths = widthsRef.current;
    if (!strip || !wrapper || rowH <= 0 || widths.length < COUNT) return;

    const wrappedPos = ((posRef.current % COUNT) + COUNT) % COUNT;

    // GPU-accelerated continuous vertical reel position
    strip.style.transform = `translate3d(0, ${-wrappedPos * rowH}px, 0)`;

    // Subtle velocity-scaled vertical blur while fast-spinning
    const speedRatio = Math.min(1, Math.abs(velRef.current) / MAX_VELOCITY);
    const blurPx = speedRatio > 0.25 ? (speedRatio - 0.25) * 1.4 : 0;
    strip.style.filter = blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : "";

    // Smoothly interpolate inline width so surrounding text glides instead of snapping
    let desiredWidth: number;
    if (modeRef.current === "landing") {
      const targetIdx = ((targetRef.current % COUNT) + COUNT) % COUNT;
      desiredWidth = widths[targetIdx];
    } else {
      const i0 = Math.floor(wrappedPos) % COUNT;
      const i1 = (i0 + 1) % COUNT;
      const frac = wrappedPos - Math.floor(wrappedPos);
      desiredWidth = widths[i0] + (widths[i1] - widths[i0]) * frac;
    }

    if (currentWidthRef.current === null) {
      currentWidthRef.current = desiredWidth;
    } else {
      const widthLerp = Math.min(1, dt * (modeRef.current === "landing" ? 12 : 8));
      currentWidthRef.current +=
        (desiredWidth - currentWidthRef.current) * widthLerp;
    }

    wrapper.style.width = `${currentWidthRef.current.toFixed(2)}px`;
  };

  const startLoop = () => {
    if (rafRef.current !== null) return;
    lastTimeRef.current = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTimeRef.current) / 1000));
      lastTimeRef.current = now;

      if (modeRef.current === "spinning") {
        velRef.current += (MAX_VELOCITY - velRef.current) * Math.min(1, dt * ACCEL_RATE);
        posRef.current += velRef.current * dt;

        // Keep posRef cleanly bounded during long hovers
        if (posRef.current >= COUNT) {
          posRef.current -= COUNT;
        }

        renderFrame(dt);
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      if (modeRef.current === "landing") {
        const displacement = targetRef.current - posRef.current;
        const accel =
          displacement * SPRING_STIFFNESS - velRef.current * SPRING_DAMPING;

        velRef.current += accel * dt;
        posRef.current += velRef.current * dt;

        const targetIdx = ((targetRef.current % COUNT) + COUNT) % COUNT;
        const targetWidth = widthsRef.current[targetIdx] ?? currentWidthRef.current ?? 0;
        const widthError =
          currentWidthRef.current === null
            ? 0
            : Math.abs(targetWidth - currentWidthRef.current);

        if (
          Math.abs(displacement) < 0.002 &&
          Math.abs(velRef.current) < 0.01 &&
          widthError < 0.3
        ) {
          posRef.current = targetIdx;
          velRef.current = 0;
          modeRef.current = "idle";
          currentWidthRef.current = targetWidth;

          if (stripRef.current && rowHeightRef.current > 0) {
            stripRef.current.style.transform = `translate3d(0, ${-targetIdx * rowHeightRef.current}px, 0)`;
            stripRef.current.style.filter = "";
          }
          if (wrapperRef.current && targetWidth > 0) {
            wrapperRef.current.style.width = `${targetWidth}px`;
          }

          setLandedIndex(targetIdx);
          rafRef.current = null;
          return;
        }

        renderFrame(dt);
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      stopLoop();
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const beginSpin = () => {
    if (burstTimeoutRef.current !== null) {
      clearTimeout(burstTimeoutRef.current);
      burstTimeoutRef.current = null;
    }

    measure();

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const nextIdx = (landedIndex + 1) % COUNT;
      posRef.current = nextIdx;
      setLandedIndex(nextIdx);
      renderFrame(0.016);
      return;
    }

    // Normalize pos into [0, COUNT) before resuming spin
    posRef.current = ((posRef.current % COUNT) + COUNT) % COUNT;
    modeRef.current = "spinning";
    velRef.current = Math.max(velRef.current, 4.5);
    startLoop();
  };

  const beginLanding = () => {
    if (modeRef.current !== "spinning") return;

    // Coast naturally forward by momentum and lock onto the next clean integer slot
    const coast = Math.max(1.3, velRef.current * 0.22);
    targetRef.current = Math.ceil(posRef.current + coast);
    modeRef.current = "landing";
    startLoop();
  };

  const handleClick = () => {
    if (modeRef.current === "spinning") return;
    beginSpin();
    burstTimeoutRef.current = setTimeout(() => {
      beginLanding();
    }, 360 + Math.random() * 260);
  };

  const current = GREETINGS[landedIndex] ?? GREETINGS[0];

  return (
    <span
      ref={wrapperRef}
      role="button"
      tabIndex={0}
      onMouseEnter={beginSpin}
      onMouseLeave={beginLanding}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      className="relative inline-block align-baseline cursor-pointer select-none"
    >
      {/* Preserves native inline baseline & initial SSR width */}
      <span aria-hidden="true" className="invisible pointer-events-none whitespace-nowrap">
        {current.text}
      </span>

      {/* Soft-masked cylindrical slot window */}
      <span
        aria-live="polite"
        className="absolute left-0 top-1/2 -translate-y-1/2 overflow-hidden whitespace-nowrap"
        style={{
          height: "1.48em",
          width: "max-content",
          maxWidth: "100%",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
        }}
      >
        <span
          ref={stripRef}
          className="flex flex-col items-start will-change-transform"
        >
          {REEL_ITEMS.map((item, idx) => (
            <span
              key={`${idx}-${item.text}`}
              ref={(el) => {
                if (idx < COUNT) {
                  itemRefs.current[idx] = el;
                }
              }}
              className="inline-flex items-center whitespace-nowrap"
              style={{ height: "1.48em", lineHeight: "1.48em" }}
            >
              {item.text}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}
