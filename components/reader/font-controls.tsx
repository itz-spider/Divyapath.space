"use client";

import { useEffect, useState } from "react";

interface FontControlsProps {
  onFontSizeChange: (size: number) => void;
  currentSize: number;
}

const MIN_SIZE = 16;
const MAX_SIZE = 28;
const STEP = 2;
const STORAGE_KEY = "divyapath-font-size";

export function FontControls({ onFontSizeChange, currentSize }: FontControlsProps) {
  const [initialized, setInitialized] = useState(false);

  // Load saved preference from localStorage
  useEffect(() => {
    if (!initialized) {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const size = parseInt(saved, 10);
        if (size >= MIN_SIZE && size <= MAX_SIZE) {
          onFontSizeChange(size);
        }
      }
      setInitialized(true);
    }
  }, [initialized, onFontSizeChange]);

  const decrease = () => {
    const newSize = Math.max(MIN_SIZE, currentSize - STEP);
    onFontSizeChange(newSize);
    localStorage.setItem(STORAGE_KEY, String(newSize));
  };

  const increase = () => {
    const newSize = Math.min(MAX_SIZE, currentSize + STEP);
    onFontSizeChange(newSize);
    localStorage.setItem(STORAGE_KEY, String(newSize));
  };

  return (
    <div className="flex items-center gap-1">
      <button
        onClick={decrease}
        disabled={currentSize <= MIN_SIZE}
        className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-muted transition-colors disabled:opacity-30"
        aria-label="Decrease font size"
        title="Decrease font size"
      >
        <span className="text-xs font-bold">A-</span>
      </button>
      <button
        onClick={increase}
        disabled={currentSize >= MAX_SIZE}
        className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-muted transition-colors disabled:opacity-30"
        aria-label="Increase font size"
        title="Increase font size"
      >
        <span className="text-sm font-bold">A+</span>
      </button>
    </div>
  );
}
