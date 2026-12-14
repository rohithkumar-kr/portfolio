
"use client";

import React, { useRef, useEffect, useState } from "react";

export type RevealDirection =
  | "up"
  | "down"
  | "left"
  | "right"
  | "none";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  threshold?: number;
  direction?: RevealDirection;
  as?: React.ElementType;
}

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  threshold = 0.12,
  direction = "up",
  as: Component = "div",
}: ScrollRevealProps) {
  const [revealed, setRevealed] = useState(false);
  const domRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const currentEl = domRef.current;

    if (!currentEl) return;

    // Respect reduced-motion preferences.
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (mediaQuery.matches) {
      const revealTimer = setTimeout(() => setRevealed(true), 0);
      return () => clearTimeout(revealTimer);
    }

    // Fallback for browsers without IntersectionObserver.
    if (typeof IntersectionObserver === "undefined") {
      const revealTimer = setTimeout(() => setRevealed(true), 0);
      return () => clearTimeout(revealTimer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Reveal when entering the viewport.
          // Hide when leaving the viewport.
          setRevealed(entry.isIntersecting);
        });
      },
      {
        threshold: Math.min(threshold, 0.08),
        rootMargin: "0px 0px -15px 0px",
      }
    );

    // Keep observing permanently so animations replay
    // on both downward and upward scrolling.
    observer.observe(currentEl);

    return () => {
      observer.disconnect();
    };
  }, [threshold]);

  // Responsive translation classes.
  let transformClass = "";

  if (direction === "up") {
    transformClass = revealed
      ? "translate-y-0"
      : "translate-y-5 md:translate-y-8";
  } else if (direction === "down") {
    transformClass = revealed
      ? "translate-y-0"
      : "-translate-y-5 md:-translate-y-8";
  } else if (direction === "left") {
    transformClass = revealed
      ? "translate-x-0"
      : "-translate-x-5 md:-translate-x-9";
  } else if (direction === "right") {
    transformClass = revealed
      ? "translate-x-0"
      : "translate-x-5 md:translate-x-9";
  }

  return (
    <Component
      ref={domRef}
      className={`
        transform-gpu
        transition-all
        duration-1000
        ease-[cubic-bezier(0.22,1,0.36,1)]
        ${revealed ? "opacity-100" : "opacity-0"}
        ${transformClass}
        ${className}
      `}
      style={{
        transitionDelay: revealed ? `${delay}ms` : "0ms",
        willChange: revealed ? "auto" : "opacity, transform",
      }}
    >
      {children}
    </Component>
  );
}
