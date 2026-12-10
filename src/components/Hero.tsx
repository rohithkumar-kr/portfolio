
"use client";

import React, { useState, useEffect } from "react";
import PortraitParticles from "./PortraitParticles";
import { portfolioData } from "@/data/portfolio";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [particlesRevealed, setParticlesRevealed] = useState(false);

  useEffect(() => {
    const mountTimer = setTimeout(() => setMounted(true), 60);
    const revealTimer = setTimeout(() => setParticlesRevealed(true), 400);

    return () => {
      clearTimeout(mountTimer);
      clearTimeout(revealTimer);
    };
  }, []);

  // Change this only if your actual image filename is different.
  const portraitSrc = "/rohit.jpg";

  return (
    <section
      id="home"
      className="relative w-full h-[100svh] min-h-[580px] flex flex-col justify-between items-center bg-[#050505] overflow-hidden select-none pt-[72px] md:pt-[76px]"
      style={{
        background:
          "radial-gradient(circle at 50% 38%, #141518 0%, #050505 85%)",
      }}
    >
      {/* Background vignette */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[0.5px] pointer-events-none" />

      {/* Ambient glow */}
      <div
        className="absolute w-[480px] h-[480px] md:w-[720px] md:h-[720px] rounded-full pointer-events-none opacity-25 -translate-x-1/2 -translate-y-1/2 left-1/2 top-[40%]"
        style={{
          background:
            "radial-gradient(circle, rgba(226, 232, 240, 0.24) 0%, rgba(148, 163, 184, 0.08) 45%, transparent 70%)",
        }}
      />

      {/* Animated particle portrait */}
      <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center overflow-hidden">
        <PortraitParticles
          src={portraitSrc}
          className="w-full h-full"
          onRevealComplete={() => setParticlesRevealed(true)}
        />
      </div>

      {/* Hero content */}
      <div className="relative z-20 w-full max-w-5xl mx-auto px-4 sm:px-6 flex-1 flex flex-col items-center justify-center text-center pointer-events-none mt-20 sm:mt-24 md:mt-[270px]">
        <div className="w-full flex flex-col items-center justify-center">
          <h1
            aria-label={`${portfolioData.heroTitleFirst} ${portfolioData.heroTitleLast}`}
            className="w-full text-center font-extrabold tracking-[-0.02em] drop-shadow-2xl leading-[1.05] uppercase text-transparent bg-clip-text bg-gradient-to-b from-[#ffffff] via-[#e2e8f0] to-[#64748b] text-[clamp(2rem,5.2vw,4.85rem)] select-none"
          >
            {/* Desktop heading */}
            <span
              aria-hidden="true"
              className="hidden sm:inline-flex items-center gap-x-[0.22em] whitespace-nowrap"
            >
              <span className="inline-flex">
                {portfolioData.heroTitleFirst.split("").map((char, i) => (
                  <span
                    key={`d-first-${i}`}
                    style={{
                      transitionDelay: mounted ? `${120 + i * 32}ms` : "0ms",
                    }}
                    className={`inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      mounted
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-6"
                    }`}
                  >
                    {char}
                  </span>
                ))}
              </span>

              <span className="inline-block">&nbsp;</span>

              <span className="inline-flex">
                {portfolioData.heroTitleLast.split("").map((char, i) => (
                  <span
                    key={`d-last-${i}`}
                    style={{
                      transitionDelay: mounted
                        ? `${
                            120 +
                            (portfolioData.heroTitleFirst.length + i) * 32
                          }ms`
                        : "0ms",
                    }}
                    className={`inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      mounted
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-6"
                    }`}
                  >
                    {char}
                  </span>
                ))}
              </span>
            </span>

            {/* Mobile heading */}
            <span
              aria-hidden="true"
              className="sm:hidden flex flex-col items-center justify-center leading-[0.98]"
            >
              <span className="inline-flex">
                {portfolioData.heroTitleFirst.split("").map((char, i) => (
                  <span
                    key={`m-first-${i}`}
                    style={{
                      transitionDelay: mounted ? `${120 + i * 30}ms` : "0ms",
                    }}
                    className={`inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      mounted
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-5"
                    }`}
                  >
                    {char}
                  </span>
                ))}
              </span>

              <span className="inline-flex mt-0.5">
                {portfolioData.heroTitleLast.split("").map((char, i) => (
                  <span
                    key={`m-last-${i}`}
                    style={{
                      transitionDelay: mounted
                        ? `${
                            120 +
                            (portfolioData.heroTitleFirst.length + i) * 30
                          }ms`
                        : "0ms",
                    }}
                    className={`inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      mounted
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-5"
                    }`}
                  >
                    {char}
                  </span>
                ))}
              </span>
            </span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              transitionDelay: mounted ? "480ms" : "0ms",
            }}
            className={`mt-3 sm:mt-4 max-w-xl text-center text-xs sm:text-sm md:text-base text-slate-300 font-light leading-relaxed drop-shadow-sm transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              mounted
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
          >
            <span className="font-semibold text-white tracking-wide font-sans">
              {portfolioData.role.bold}
            </span>
            <span className="mx-2 text-zinc-500 font-sans">·</span>
            <span className="italic text-slate-300 font-serif">
              {portfolioData.role.light}
            </span>
          </p>

          {/* Buttons */}
          <div
            style={{
              transitionDelay: mounted ? "620ms" : "0ms",
            }}
            className={`mt-5 sm:mt-6 flex flex-row items-center justify-center gap-2.5 sm:gap-3.5 pointer-events-auto transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              mounted
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
          >
            {/* About */}
            <a
              href="#about"
              aria-label="Scroll to About section"
              className="group w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/20 bg-black/60 backdrop-blur-md text-white hover:bg-[var(--accent)] hover:text-black hover:border-[var(--accent)] transition-all duration-300 flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] shadow-lg"
            >
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </a>

            {/* Projects */}
            <a
              href="#project"
              className="h-10 sm:h-11 px-5 sm:px-6 rounded-full border border-white/20 bg-black/60 backdrop-blur-md text-gray-200 text-xs sm:text-sm font-medium tracking-wide hover:bg-white/10 hover:border-white/40 hover:text-white transition-all duration-300 flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] shadow-lg"
            >
              Explore Projects
            </a>

            {/* Contact */}
            <a
              href="#contact"
              className="h-10 sm:h-11 px-5 sm:px-6 rounded-full border border-[var(--accent)] bg-[var(--accent)] text-black text-xs sm:text-sm font-semibold tracking-wide hover:bg-[var(--accent-hover)] transition-all duration-300 flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-white shadow-lg"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div
        style={{
          transitionDelay: mounted ? "780ms" : "0ms",
        }}
        className={`w-full shrink-0 flex flex-col items-center gap-1 pb-4 sm:pb-5 z-20 pointer-events-auto transition-all duration-700 ${
          mounted
            ? "opacity-50 hover:opacity-90 translate-y-0"
            : "opacity-0 translate-y-2"
        }`}
      >
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="flex flex-col items-center gap-1 text-[8px] sm:text-[9px] tracking-[0.25em] text-zinc-400 hover:text-white uppercase font-mono transition-colors"
        >
          <span>Scroll</span>
          <div className="w-px h-3.5 sm:h-4.5 bg-gradient-to-b from-white/40 to-transparent" />
        </a>
      </div>
    </section>
  );
}
