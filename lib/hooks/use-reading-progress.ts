"use client";

import { useState, useEffect, useCallback, useRef } from "react";

export function useReadingProgress() {
  const [progress, setProgress] = useState(0);
  const lastSavedProgress = useRef(0);

  const calculateProgress = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 0) return 0;
    return Math.min(Math.round((scrollTop / docHeight) * 100), 100);
  }, []);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentProgress = calculateProgress();
          setProgress(currentProgress);

          // Save progress every 10% milestone
          const milestone = Math.floor(currentProgress / 10) * 10;
          const lastMilestone = Math.floor(lastSavedProgress.current / 10) * 10;

          if (milestone > lastMilestone) {
            lastSavedProgress.current = currentProgress;
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Calculate initial progress
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [calculateProgress]);

  return progress;
}
