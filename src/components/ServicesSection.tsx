"use client";

import React, { useState } from "react";
import ScrollReveal from "./ScrollReveal";
import { portfolioData } from "@/data/portfolio";

export default function ServicesSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const toggleRow = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="service"
      className="nav-section bg-[#050505] text-white pt-6 md:pt-10 pb-16 md:pb-24 px-4 sm:px-6 md:px-[4.5vw] lg:px-[5.5vw] flex flex-col relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Heading - Compact spacing, Aligned to Upper-Right */}
        <ScrollReveal direction="left" className="flex flex-col items-end justify-end w-full pb-5 md:pb-6 text-right">
          <span className="text-[10px] md:text-[11px] uppercase tracking-[0.32em] text-gray-400 block mb-2 font-mono">
            EXPERTISE & SERVICES
          </span>
          <h2 className="text-[clamp(2.25rem,5vw,4.5rem)] font-black tracking-tight drop-shadow-2xl leading-[0.95] text-right uppercase">
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#f8fafc] via-[#cbd5e1] to-[#64748b]">
              WHAT I
            </span>
            <span className="block font-light italic text-slate-300 lowercase font-serif mt-0.5">
              can build
            </span>
          </h2>
        </ScrollReveal>

        {/* Services List with Subtle Dark-Gray Dividers */}
        <div className="w-full border-t border-zinc-800">
          {portfolioData.services.map((service, idx) => {
            const isExpanded = activeId === service.id;
            const isLit = isExpanded || hoveredId === service.id;
            const isEven = idx % 2 === 0;

            return (
              <ScrollReveal
                key={service.id}
                direction={isEven ? "left" : "right"}
                delay={idx * 60}
                className="w-full"
              >
                <div
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  className={`w-full border-b border-zinc-800 cursor-pointer transition-colors duration-300 ease-out outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[var(--accent)] ${
                    isLit
                      ? "bg-[var(--surface-lit)] text-[var(--surface-lit-ink)]"
                      : "bg-transparent text-white"
                  }`}
                  onClick={() => toggleRow(service.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleRow(service.id);
                    }
                  }}
                  onMouseEnter={() => setHoveredId(service.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  {/* Row Header: Compact Height, Vertically Centered Number, Title & Arrow */}
                  <div className="w-full flex items-center justify-between min-h-[68px] sm:min-h-[80px] md:min-h-[88px] lg:min-h-[96px] py-4 sm:py-5 md:py-6 px-3 sm:px-5 md:px-7 gap-3 sm:gap-5 md:gap-8">
                    <div className="flex items-center gap-3 sm:gap-5 md:gap-7 min-w-0 flex-1">
                      {/* Consistent Narrow Column for Service Number */}
                      <span
                        className={`text-[12px] sm:text-[13px] md:text-[15px] font-mono font-bold shrink-0 transition-colors duration-300 w-7 sm:w-9 md:w-11 text-left ${
                          isLit
                            ? "text-[var(--surface-lit-ink)] opacity-75"
                            : "text-[var(--accent)] opacity-85"
                        }`}
                      >
                        {service.id}
                      </span>

                      {/* Service Title: Refined Typography (Desktop ~21-25px, Tablet ~18-21px, Mobile ~15-18px) */}
                      <h3
                        className={`text-[clamp(1rem,1.4vw+0.25rem,1.45rem)] font-[750] uppercase tracking-tight leading-[1.3] transition-colors duration-300 flex-1 min-w-0 break-words ${
                          isLit ? "text-[var(--surface-lit-ink)]" : "text-white"
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>

                    {/* Far-Right Aligned Diagonal Arrow */}
                    <div className="shrink-0 flex items-center justify-center pl-2">
                      <svg
                        className={`w-5 h-5 sm:w-5.5 sm:h-5.5 md:w-6 md:h-6 transition-transform duration-300 ${
                          isLit
                            ? "text-[var(--surface-lit-ink)]"
                            : "text-[var(--accent)]"
                        } ${isExpanded ? "rotate-90 translate-y-0.5" : "rotate-0"}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M7 17L17 7M17 7H7M17 7V17"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Expandable Accordion Body */}
                  <div
                    className={`overflow-hidden transition-all duration-400 ease-in-out w-full ${
                      isExpanded
                        ? "max-h-[500px] opacity-100 pb-5 sm:pb-6"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="pl-10 sm:pl-14 md:pl-18 pr-3 sm:pr-5 md:pr-7 pt-1 flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-10 justify-between items-start">
                      {/* Concise Description */}
                      <div className="max-w-2xl">
                        <p
                          className={`text-xs sm:text-sm md:text-[15px] leading-relaxed font-light transition-colors duration-300 ${
                            isLit
                              ? "text-[var(--surface-lit-ink-soft)]"
                              : "text-gray-300"
                          }`}
                        >
                          {service.description}
                        </p>
                      </div>

                      {/* Capabilities Badges & Project Link */}
                      <div className="flex flex-col gap-3 shrink-0 lg:max-w-md">
                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                          {service.capabilities.map((cap, capIdx) => (
                            <span
                              key={capIdx}
                              className={`text-[11px] sm:text-xs px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full font-mono transition-colors duration-300 ${
                                isLit
                                  ? "bg-black/10 text-[var(--surface-lit-ink)] border border-black/15"
                                  : "bg-white/[0.06] text-gray-300 border border-white/10"
                              }`}
                            >
                              {cap}
                            </span>
                          ))}
                        </div>

                        <a
                          href="#project"
                          onClick={(e) => e.stopPropagation()}
                          className={`inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider px-3.5 sm:px-4 py-1.5 rounded-full w-max transition-all duration-300 outline-none focus-visible:ring-2 ${
                            isLit
                              ? "bg-[var(--surface-lit-ink)] text-[var(--surface-lit)] hover:opacity-90 focus-visible:ring-[var(--surface-lit-ink)]"
                              : "bg-[var(--accent)] text-black hover:bg-[var(--accent-hover)] focus-visible:ring-white"
                          }`}
                        >
                          <span>Explore Related Work</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
