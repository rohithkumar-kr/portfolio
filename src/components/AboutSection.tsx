
"use client";

import React, { useEffect, useRef, useState } from "react";
import ScrollReveal from "./ScrollReveal";
import { portfolioData, TechStackCategory } from "@/data/portfolio";

function MarqueeRow({
  items,
  copies,
  duration,
  reverse,
}: TechStackCategory) {
  const repeated = Array.from({ length: copies }, () => items).flat();
  const doubleList = [...repeated, ...repeated];

  return (
    <div className="marquee-row py-1" aria-hidden="true">
      <div
        className="marquee-track flex gap-2"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {doubleList.map((tech, idx) => (
          <span
            key={`${tech}-${idx}`}
            className="mx-1 md:mx-1.5 inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 md:px-5 md:py-2.5 text-[13px] md:text-[14px] font-medium tracking-wide text-gray-300 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function AboutSection() {
  const bioRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateProgress = () => {
      const element = bioRef.current;

      if (!element) {
        ticking = false;
        return;
      }

      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Start when the box enters the viewport.
      const start = viewportHeight * 0.88;

      // Finish as the box moves towards the upper part of the viewport.
      const end = viewportHeight * 0.18;

      const progress = Math.max(
        0,
        Math.min(1, (start - rect.top) / (start - end))
      );

      setScrollProgress(progress);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    updateProgress();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const clamp = (value: number, min: number, max: number) =>
    Math.max(min, Math.min(max, value));

  const smoothstep = (value: number) => {
    const t = clamp(value, 0, 1);
    return t * t * (3 - 2 * t);
  };

  // Stage 1: Box appears first.
  const boxProgress = smoothstep(scrollProgress / 0.16);

  // Stage 2: Words brighten progressively.
  const wordProgress = clamp(
    (scrollProgress - 0.16) / 0.84,
    0,
    1
  );

  const words = portfolioData.bioIntro;

  return (
    <section
      id="about"
      className="nav-section bg-[#050505] text-white pt-6 md:pt-10 pb-0 px-4 sm:px-6 md:px-16 flex flex-col justify-center relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full z-10 pt-4 md:pt-6 pb-10 md:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-8 md:gap-12 lg:gap-20 items-center">

          {/* Heading */}
          <ScrollReveal
            direction="left"
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.32em] text-gray-500 mb-3 md:mb-4 font-mono">
              About me
            </span>

            <h2 className="text-[clamp(4.5rem,11vw,9.5rem)] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-[#f8fafc] via-[#cbd5e1] to-[#475569] drop-shadow-2xl leading-[0.88]">
              Intro
            </h2>
          </ScrollReveal>

          {/* Bio Box */}
          <div ref={bioRef} className="relative">
            <div
              className="relative bg-white/[0.035] backdrop-blur-md px-6 py-8 md:p-10 lg:p-11 rounded-3xl border border-white/10 shadow-2xl text-left"
              style={{
                opacity: boxProgress,
                transform: `translateY(${(1 - boxProgress) * 30}px)`,
                borderColor: `rgba(255,255,255,${0.04 + boxProgress * 0.06})`,
              }}
            >
              <p className="text-[15px] sm:text-base md:text-lg leading-[1.75] font-light">
                {words.map((item, index) => {
                  // Each word gets its own continuous reveal progress.
                  const individualProgress =
                    wordProgress * words.length - index;

                  // Start faintly visible, then brighten smoothly.
                  const brightness = smoothstep(individualProgress);

                  const opacity = 0.15 + brightness * 0.85;

                  const color = item.className
                    ? undefined
                    : `rgba(220, 220, 220, ${opacity})`;

                  return (
                    <React.Fragment key={index}>
                      <span
                        className={
                          item.className
                            ? item.className
                            : "text-gray-300"
                        }
                        style={{
                          opacity: item.className
                            ? opacity
                            : opacity,
                          color,
                          filter: `blur(${(1 - brightness) * 1.2}px)`,
                          transition: "opacity 100ms linear, filter 100ms linear",
                        }}
                      >
                        {item.text}
                      </span>

                      {index < words.length - 1 ? " " : ""}
                    </React.Fragment>
                  );
                })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Technology Stack */}
      <ScrollReveal
        delay={200}
        className="relative mt-auto -mx-4 sm:-mx-6 md:-mx-16 pt-8 pb-6 bg-[#030303]"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="flex items-center gap-4 px-4 sm:px-6 md:px-16 mb-5 max-w-7xl mx-auto">
          <span className="text-[10px] md:text-[11px] uppercase tracking-[0.32em] text-gray-500 whitespace-nowrap font-mono">
            Core stack & tools
          </span>

          <span className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
        </div>

        <div className="flex flex-col gap-2.5 md:gap-3 overflow-hidden">
          {portfolioData.stackCategories.map((category) => (
            <MarqueeRow
              key={category.label}
              {...category}
            />
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
