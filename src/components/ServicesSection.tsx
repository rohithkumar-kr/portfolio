
"use client";

import React, { useEffect, useState } from "react";
import { portfolioData } from "@/data/portfolio";

export default function ServicesSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [visibleRows, setVisibleRows] = useState<Set<string>>(
    new Set()
  );

  const toggleRow = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  // Independent scroll reveal for every service row.
  useEffect(() => {
    const rows = document.querySelectorAll<HTMLElement>(
      "[data-service-row]"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        setVisibleRows((previous) => {
          const next = new Set(previous);

          entries.forEach((entry) => {
            const id = (entry.target as HTMLElement).dataset.serviceId;

            if (!id) return;

            if (entry.isIntersecting) {
              next.add(id);
            } else {
              next.delete(id);
            }
          });

          return next;
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    rows.forEach((row) => observer.observe(row));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="service"
      className="nav-section relative min-h-screen w-full overflow-hidden bg-[#050505] text-white flex flex-col justify-center py-20 md:py-24"
    >
      {/* SECTION HEADING */}
      <div className="w-full px-6 sm:px-10 md:px-[7.5vw] mb-10 md:mb-12">
        <div className="flex w-full flex-col items-end text-right">
          <span className="mb-3 font-mono text-[10px] md:text-[12px] uppercase tracking-[0.35em] text-gray-400">
            Expertise & Services
          </span>

          <h2 className="text-right font-black uppercase tracking-[-0.065em] leading-[0.86]">
            <span className="block text-[clamp(3.5rem,8vw,8rem)] text-transparent bg-clip-text bg-gradient-to-b from-[#f8fafc] via-[#cbd5e1] to-[#64748b]">
              What I
            </span>

            <span className="mt-1 block font-serif text-[clamp(3rem,7vw,7rem)] font-light italic lowercase tracking-[-0.055em] text-slate-300">
              can build
            </span>
          </h2>
        </div>
      </div>

      {/* FULL-WIDTH SERVICES LIST */}
      <div className="w-full border-t border-white/[0.18]">
        {portfolioData.services.map((service) => {
          const isExpanded = activeId === service.id;
          const isLit =
            isExpanded || hoveredId === service.id;
          const isVisible = visibleRows.has(service.id);

          return (
            <div
              key={service.id}
              data-service-row
              data-service-id={service.id}
              className={`w-full transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-16"
              }`}
            >
              <div
                role="button"
                tabIndex={0}
                aria-expanded={isExpanded}
                onClick={() => toggleRow(service.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleRow(service.id);
                  }
                }}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`group relative w-full cursor-pointer border-b border-white/[0.18] outline-none transition-all duration-500 ease-out focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-white ${
                  isLit
                    ? "bg-white/[0.075] shadow-[inset_4px_0_0_0_rgba(255,255,255,0.7)]"
                    : "bg-transparent hover:bg-white/[0.045] hover:border-white/30"
                }`}
              >
                {/* ROW HEADER */}
                <div className="flex min-h-[105px] w-full items-center justify-between gap-5 px-6 py-7 sm:px-10 md:min-h-[135px] md:px-[4.5vw] lg:py-9">
                  <div className="flex min-w-0 flex-1 items-center gap-6 md:gap-10 lg:gap-14">
                    <span
                      className={`w-10 shrink-0 font-mono text-base font-semibold tabular-nums transition-colors duration-300 md:w-16 md:text-2xl ${
                        isLit ? "text-white" : "text-gray-400"
                      }`}
                    >
                      {service.id}
                    </span>

                    <h3
                      className={`min-w-0 text-[clamp(1.05rem,2.1vw,2rem)] font-extrabold uppercase leading-tight tracking-[-0.035em] transition-all duration-500 ${
                        isLit
                          ? "text-white translate-x-2"
                          : "text-gray-100 group-hover:text-white group-hover:translate-x-2"
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  {/* ARROW: DOWN-RIGHT → UP-RIGHT */}
                  <div className="flex shrink-0 items-center justify-center">
                    <svg
                      className={`h-7 w-7 md:h-9 md:w-9 transition-transform duration-500 ease-in-out ${
                        isExpanded
                          ? "-rotate-90 text-white"
                          : "rotate-0 text-gray-300 group-hover:text-white"
                      }`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M7 7L17 17M7 17H17V7"
                      />
                    </svg>
                  </div>
                </div>

                {/* EXPANDABLE CONTENT */}
                <div
                  className={`grid transition-all duration-500 ease-in-out ${
                    isExpanded
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="flex flex-col justify-between gap-7 px-6 pb-9 sm:px-10 md:flex-row md:items-start md:gap-12 md:px-[calc(4.5vw+4rem)] md:pb-12 lg:pl-[calc(4.5vw+6.5rem)]">
                      {/* DESCRIPTION */}
                      <div className="max-w-2xl">
                        <p className="text-sm font-light leading-[1.9] text-gray-300 md:text-base lg:text-lg">
                          {service.description}
                        </p>
                      </div>

                      {/* CAPABILITIES */}
                      <div className="flex max-w-xl shrink-0 flex-col gap-5">
                        <div className="flex flex-wrap gap-2">
                          {service.capabilities.map(
                            (capability, capIdx) => (
                              <span
                                key={capIdx}
                                className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-gray-300 transition-colors duration-300 hover:border-white/30 hover:text-white md:text-xs"
                              >
                                {capability}
                              </span>
                            )
                          )}
                        </div>

                        <a
                          href="#project"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex w-fit items-center gap-3 rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition-all duration-300 hover:bg-gray-300"
                        >
                          Explore Related Work
                          <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="h-8 md:h-12" />
    </section>
  );
}
