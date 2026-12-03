"use client";

import { useState, useSyncExternalStore } from "react";
import { NOT_FOUND_EMOTICONS } from "@/data/notFoundEmoticons";

let initialClientIndex: number | null = null;

function getClientInitialIndex() {
  if (initialClientIndex === null) {
    initialClientIndex = Math.floor(Math.random() * NOT_FOUND_EMOTICONS.length);
  }
  return initialClientIndex;
}

function getServerInitialIndex() {
  return 0;
}

const emptySubscribe = () => () => {};

export default function NotFoundEmoticon() {
  const defaultIndex = useSyncExternalStore(
    emptySubscribe,
    getClientInitialIndex,
    getServerInitialIndex
  );

  const [overrideIndex, setOverrideIndex] = useState<number | null>(null);
  const activeIndex = overrideIndex ?? defaultIndex;
  const emoticon = NOT_FOUND_EMOTICONS[activeIndex] ?? "┐(￣ヘ￣)┌";

  const handleShuffle = () => {
    if (NOT_FOUND_EMOTICONS.length <= 1) return;
    let next = activeIndex;
    while (next === activeIndex) {
      next = Math.floor(Math.random() * NOT_FOUND_EMOTICONS.length);
    }
    setOverrideIndex(next);
  };

  return (
    <button
      type="button"
      onClick={handleShuffle}
      title="Click for another emoticon"
      aria-label="Randomize emoticon"
      className="text-4xl sm:text-6xl font-normal tracking-tight text-[#0A0A0A] select-none leading-none animate-bounce cursor-pointer hover:opacity-75 transition-opacity"
    >
      {emoticon}
    </button>
  );
}
