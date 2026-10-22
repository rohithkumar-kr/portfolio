"use client";

import React, { useState, useRef, useCallback } from "react";
import ScrollReveal from "./ScrollReveal";
import { portfolioData, ComponentItem } from "@/data/portfolio";

const sectionAnchorMap: Record<string, string> = {
  "part-01": "#home",
  "part-02": "#service",
  "part-03": "#about",
  "part-04": "#project",
  "part-05": "#contact",
  "part-06": "#home",
};

export default function ComponentsShelf() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const items = portfolioData.componentsSection;

  const scrollToIndex = (index: number) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const clamped = Math.max(0, Math.min(items.length - 1, index));
    const targetChild = container.children[clamped] as HTMLElement;
    if (targetChild) {
      container.scrollTo({
        left: targetChild.offsetLeft - container.offsetLeft,
        behavior: "smooth",
      });
      setActiveIndex(clamped);
    }
  };

  const handleScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const scrollLeft = container.scrollLeft;
    let closestIndex = 0;
    let minDistance = Infinity;

    Array.from(container.children).forEach((child, i) => {
      const childEl = child as HTMLElement;
      const distance = Math.abs(
        childEl.offsetLeft - container.offsetLeft - scrollLeft
      );
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = i;
      }
    });

    setActiveIndex(closestIndex);
  }, []);

  const nextCard = () => {
    scrollToIndex(Math.min(items.length - 1, activeIndex + 1));
  };

  const prevCard = () => {
    scrollToIndex(Math.max(0, activeIndex - 1));
  };

  const handleTrackKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      nextCard();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevCard();
    }
  };

  return (
    <section
      id="components"
      className="nav-section bg-[#050505] w-full text-white pt-8 md:pt-12 pb-20 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto w-full flex flex-col lg:flex-row lg:items-start gap-6 px-4 sm:px-6 md:px-16">
        {/* Left Column: Information Panel with ScrollReveal */}
        <ScrollReveal direction="left" className="w-full lg:w-[320px] xl:w-[380px] shrink-0 flex flex-col">
          <div className="bg-white/[0.04] p-7 md:p-9 border-t-2 border-[var(--accent)] rounded-t-xl">
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.32em] text-gray-500 block mb-3 font-mono">
              Component Architecture
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight mb-4">
              Interface parts built with precision.
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed">
              A curated collection of bespoke interface modules, canvas engines, and interaction patterns developed with pure modern TypeScript, CSS, and Next.js.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 mt-3 bg-white/[0.04] p-6 rounded-b-xl border-b border-white/10">
            <a
              href="#project"
              className="group px-5 py-2.5 bg-[var(--accent)] text-black text-xs font-bold tracking-[0.12em] uppercase hover:bg-[var(--accent-hover)] transition-all inline-flex items-center gap-2 rounded-full shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Explore Projects</span>
              <svg
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                />
              </svg>
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 border border-white/20 text-white text-xs font-semibold tracking-[0.12em] uppercase hover:bg-white hover:text-black transition-all rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              Get In Touch
            </a>
          </div>
        </ScrollReveal>

        {/* Right Column: Interactive Shelf / Carousel with ScrollReveal */}
        <ScrollReveal
          direction="right"
          delay={120}
          className="flex-1 min-w-0 flex flex-col bg-white/[0.025] p-5 md:p-8 rounded-2xl border border-white/[0.07] gap-5"
        >
          {/* Header Controls for Shelf */}
          <div className="flex items-center justify-between pb-3 border-b border-white/5">
            <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">
              Interactive Shelf ({items.length} parts)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevCard}
                disabled={activeIndex === 0}
                aria-label="Previous component"
                className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-gray-300 hover:text-white hover:border-white/40 disabled:opacity-25 disabled:pointer-events-none transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                ←
              </button>
              <button
                type="button"
                onClick={nextCard}
                disabled={activeIndex === items.length - 1}
                aria-label="Next component"
                className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-gray-300 hover:text-white hover:border-white/40 disabled:opacity-25 disabled:pointer-events-none transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                →
              </button>
            </div>
          </div>

          {/* Cards Track */}
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            onKeyDown={handleTrackKeyDown}
            tabIndex={0}
            role="region"
            aria-label="Components carousel, use arrow keys to navigate"
            className="flex items-stretch gap-4 sm:gap-5 py-2 overflow-x-auto snap-x snap-mandatory cursor-grab active:cursor-grabbing outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] rounded-lg [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item, idx) => {
              const isActive = activeIndex === idx;
              const targetAnchor = sectionAnchorMap[item.id] || "#about";
              return (
                <div
                  key={item.id}
                  onClick={() => scrollToIndex(idx)}
                  className="relative shrink-0 snap-start flex flex-col w-[270px] sm:w-[310px] lg:w-[330px] cursor-pointer"
                >
                  <div
                    className={`block w-full h-full text-left bg-[#0c0c0e] border transition-all duration-300 rounded-xl overflow-hidden flex flex-col justify-between p-5 sm:p-6 ${
                      isActive
                        ? "border-[var(--accent)]/50 shadow-[0_0_25px_-5px_rgba(232,228,220,0.15)]"
                        : "border-white/10 hover:border-white/25"
                    }`}
                  >
                    {/* Top Meta */}
                    <div>
                      <div className="flex items-center justify-between mb-3.5">
                        <span className="text-[10px] uppercase font-mono tracking-widest text-[var(--accent)] font-bold">
                          {item.id}
                        </span>
                        <span className="text-[10px] font-mono tracking-wider px-2 py-0.5 rounded bg-white/[0.06] text-gray-400">
                          {item.category}
                        </span>
                      </div>

                      {/* Title & Tagline */}
                      <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-1">
                        {item.name}
                      </h3>
                      <p className="text-xs text-gray-400 font-mono mb-3.5">
                        {item.tagline}
                      </p>

                      {/* Description */}
                      <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed mb-5">
                        {item.description}
                      </p>
                    </div>

                    {/* Footer Tech Info */}
                    <div className="pt-3.5 border-t border-white/[0.08] flex items-center justify-between">
                      <span className="text-[10px] font-mono text-gray-500 uppercase">
                        {item.tech}
                      </span>
                      <a
                        href={targetAnchor}
                        onClick={(e) => e.stopPropagation()}
                        className="text-[11px] font-mono uppercase text-[var(--accent)] flex items-center gap-1 hover:underline outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)]"
                      >
                        Inspect
                        <span>↗</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination Indicators & Status */}
          <div className="flex items-center justify-between gap-4 pt-2">
            <div className="flex gap-1.5">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToIndex(idx)}
                  aria-label={`Go to ${item.name}`}
                  className={`h-1 transition-all duration-300 rounded-full outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] ${
                    idx === activeIndex
                      ? "w-7 bg-[var(--accent)]"
                      : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            <span className="text-[10px] sm:text-[11px] tracking-widest text-gray-500 font-mono">
              0{activeIndex + 1} / 0{items.length}
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
