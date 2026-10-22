"use client";

import React, { useRef, useEffect, useState } from "react";

export type RevealDirection = "up" | "down" | "left" | "right" | "none";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // Delay in ms before animating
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
    // Check if user prefers reduced motion
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setRevealed(true);
      return;
    }

    const currentEl = domRef.current;
    if (!currentEl) {
      setRevealed(true);
      return;
    }

    // If element is already in viewport on mount (e.g. hash navigation or page refresh), reveal promptly
    const checkInViewport = () => {
      if (!currentEl) return false;
      const rect = currentEl.getBoundingClientRect();
      return rect.top < window.innerHeight - 15 && rect.bottom > 15;
    };

    if (checkInViewport()) {
      setRevealed(true);
      return;
    }

    // Safety fallback: if IntersectionObserver is not supported, reveal immediately
    if (typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: Math.min(threshold, 0.08),
        rootMargin: "0px 0px -15px 0px",
      }
    );

    observer.observe(currentEl);

    // Hash navigation listener to ensure scrolled targets always reveal
    const handleHashChange = () => {
      if (checkInViewport()) {
        setRevealed(true);
      }
    };
    window.addEventListener("hashchange", handleHashChange);

    // Timeout safety fallback so content is never stuck invisible
    const safetyTimer = setTimeout(() => {
      setRevealed(true);
    }, 2800);

    return () => {
      clearTimeout(safetyTimer);
      window.removeEventListener("hashchange", handleHashChange);
      if (currentEl) {
        observer.unobserve(currentEl);
      }
      observer.disconnect();
    };
  }, [threshold]);

  // Responsive translation classes:
  // Desktop: ~32-36px offset
  // Mobile: ~18-20px offset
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
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        revealed ? "opacity-100" : "opacity-0"
      } ${transformClass} ${className}`}
      style={{
        transitionDelay: delay ? `${delay}ms` : undefined,
        willChange: revealed ? "auto" : "opacity, transform",
      }}
    >
      {children}
    </Component>
  );
}
