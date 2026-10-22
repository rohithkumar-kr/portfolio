"use client";

import React from "react";
import ScrollReveal from "./ScrollReveal";
import { portfolioData, Project } from "@/data/portfolio";

function ProjectVisualPreview({ project }: { project: Project }) {
  if (project.number === "01") {
    // Kaiken AI preview: High-fidelity interactive UI simulation of career intelligence
    return (
      <div className="w-full h-full bg-[#0a0a0c] p-5 sm:p-7 flex flex-col justify-between font-mono select-none">
        {/* Top Bar */}
        <div className="flex items-center justify-between pb-3.5 border-b border-white/[0.08]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-white/90 font-sans font-bold tracking-wider uppercase">
              Kaiken AI Studio
            </span>
          </div>
          <span className="text-[10px] tracking-widest text-gray-500 uppercase">
            ATS Engine v2.4
          </span>
        </div>

        {/* Center Metrics Dashboard */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 my-3.5">
          <div className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.06] flex flex-col">
            <span className="text-[9px] text-gray-400 tracking-wider uppercase font-mono">ATS Match</span>
            <span className="text-2xl font-bold text-white mt-0.5">94.8%</span>
            <span className="text-[9px] text-emerald-400 mt-0.5">High Compatibility</span>
          </div>
          <div className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.06] flex flex-col">
            <span className="text-[9px] text-gray-400 tracking-wider uppercase font-mono">Keywords</span>
            <span className="text-2xl font-bold text-white mt-0.5">28 / 30</span>
            <span className="text-[9px] text-gray-400 mt-0.5">Role Aligned</span>
          </div>
          <div className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.06] col-span-2 sm:col-span-1 flex flex-col">
            <span className="text-[9px] text-gray-400 tracking-wider uppercase font-mono">Readiness</span>
            <span className="text-2xl font-bold text-[var(--accent)] mt-0.5">Ready</span>
            <span className="text-[9px] text-gray-400 mt-0.5">Cover Letter Sync</span>
          </div>
        </div>

        {/* Mock Content Snippet */}
        <div className="space-y-1.5 p-3 rounded-lg bg-white/[0.02] border border-white/[0.05] text-[11px] font-sans">
          <div className="flex items-center justify-between text-gray-400 text-[10px] uppercase font-mono">
            <span>Resume Intelligence Stream</span>
            <span className="text-emerald-400">Analysis Complete</span>
          </div>
          <p className="text-gray-300 text-xs line-clamp-2 font-light">
            Identified quantitative impact metrics in Full-Stack leadership and AI pipeline integration. Optimized tone for technical evaluation.
          </p>
        </div>

        {/* Bottom Tag Bar */}
        <div className="flex items-center justify-between pt-3 border-t border-white/[0.08] text-[10px] text-gray-500">
          <span>Prisma • PostgreSQL Schema</span>
          <span>Next.js App Router</span>
        </div>
      </div>
    );
  }

  // CertiGuard preview: Machine Learning & Verification Pipeline
  return (
    <div className="w-full h-full bg-[#0a0a0c] p-5 sm:p-7 flex flex-col justify-between font-mono select-none">
      {/* Top Bar */}
      <div className="flex items-center justify-between pb-3.5 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs text-white/90 font-sans font-bold tracking-wider uppercase">
            CertiGuard Pipeline
          </span>
        </div>
        <span className="text-[10px] tracking-widest text-gray-500 uppercase">
          PyTorch • FastAPI
        </span>
      </div>

      {/* Verification Steps Visual */}
      <div className="flex flex-col gap-2 my-3.5">
        <div className="flex items-center justify-between p-2 rounded bg-white/[0.03] border border-white/[0.06] text-xs">
          <div className="flex items-center gap-2.5">
            <span className="text-emerald-400 text-xs">✓</span>
            <span className="text-gray-200 text-xs">Preprocessing & Normalization</span>
          </div>
          <span className="text-gray-500 text-[10px]">12ms</span>
        </div>
        <div className="flex items-center justify-between p-2 rounded bg-white/[0.03] border border-white/[0.06] text-xs">
          <div className="flex items-center gap-2.5">
            <span className="text-emerald-400 text-xs">✓</span>
            <span className="text-gray-200 text-xs">Tamper & Anomaly Classification</span>
          </div>
          <span className="text-emerald-400 text-[10px]">0.992 Conf</span>
        </div>
        <div className="flex items-center justify-between p-2 rounded bg-white/[0.03] border border-white/[0.06] text-xs">
          <div className="flex items-center gap-2.5">
            <span className="text-emerald-400 text-xs">✓</span>
            <span className="text-gray-200 text-xs">Cryptographic Hash Validation</span>
          </div>
          <span className="text-cyan-400 text-[10px]">Verified</span>
        </div>
      </div>

      {/* Terminal Inference Footer */}
      <div className="p-2.5 rounded-lg bg-black/60 border border-white/[0.05] text-[11px] text-gray-400 font-mono">
        <div className="flex items-center gap-2 text-[10px] text-gray-500">
          <span className="text-emerald-400">$</span>
          <span>docker run certiguard-api --workers 4</span>
        </div>
        <div className="mt-1 text-gray-300 text-[10px] truncate">
          [INFO] Model loaded: ResNet-based detector • Service healthy
        </div>
      </div>

      {/* Bottom Tag Bar */}
      <div className="flex items-center justify-between pt-3 border-t border-white/[0.08] text-[10px] text-gray-500">
        <span>Docker Containerized</span>
        <span>FastAPI Async Endpoint</span>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="project"
      className="nav-section bg-[#050505] w-full text-white pt-8 md:pt-12 pb-20 px-4 sm:px-6 md:px-16 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start w-full gap-8 lg:gap-12 mb-12 lg:mb-16">
          <ScrollReveal direction="left" className="w-full lg:w-7/12">
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.32em] text-gray-500 block mb-3 font-mono">
              Selected Work
            </span>
            <h2 className="text-[clamp(2.5rem,5.5vw,4.75rem)] font-black tracking-tight drop-shadow-2xl leading-[0.98] uppercase">
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#f8fafc] via-[#cbd5e1] to-[#475569]">
                Featured
              </span>
              <span className="block font-light italic text-slate-300 lowercase font-serif mt-1">
                projects
              </span>
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={100} className="w-full lg:w-5/12 flex flex-col items-start lg:pt-4">
            <p className="text-gray-300 text-sm md:text-base font-light leading-relaxed mb-5 max-w-lg">
              Production-focused web applications and machine learning engineering, built with robust architectures, clear data modeling, and attention to user interaction.
            </p>
            <a
              href="#contact"
              className="cursor-pointer px-5 py-2.5 rounded-full border border-[var(--accent)] bg-[var(--accent)] text-black font-semibold text-xs md:text-sm hover:bg-[var(--accent-hover)] transition-all flex items-center gap-2 outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Get In Touch</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                />
              </svg>
            </a>
          </ScrollReveal>
        </div>

        {/* Project Cards List */}
        <div className="flex flex-col gap-18 lg:gap-28 w-full">
          {portfolioData.projects.map((project, index) => {
            const isEven = index % 2 === 0;
            const previewDir = isEven ? "left" : "right";
            const detailsDir = isEven ? "right" : "left";

            return (
              <div
                key={project.name}
                className={`flex flex-col ${
                  isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                } items-stretch justify-between gap-10 lg:gap-14 w-full group`}
              >
                {/* Visual Preview Container with ScrollReveal */}
                <ScrollReveal
                  direction={previewDir}
                  delay={index * 120}
                  className="w-full lg:w-6/12 relative aspect-[16/11] rounded-2xl overflow-hidden border border-white/10 group-hover:border-white/25 transition-all duration-500 shadow-2xl bg-[#09090b]"
                >
                  <ProjectVisualPreview project={project} />
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl pointer-events-none" />
                </ScrollReveal>

                {/* Project Details Column with Staggered ScrollReveal */}
                <ScrollReveal
                  direction={detailsDir}
                  delay={index * 120 + 100}
                  className="w-full lg:w-5/12 flex flex-col justify-center items-start"
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className="text-[var(--accent)] text-xs font-bold tracking-widest uppercase font-mono">
                      Project {project.number}
                    </span>
                    <span className="h-px w-6 bg-white/20" />
                    <span className="text-gray-400 text-xs font-mono">
                      {project.subtitle}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight uppercase mb-3.5 group-hover:text-[var(--accent)] transition-colors duration-300">
                    {project.name}
                  </h3>

                  <p className="text-gray-300 text-sm md:text-base font-light leading-relaxed mb-5 max-w-xl">
                    {project.description}
                  </p>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] md:text-xs font-mono px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links / Action Buttons */}
                  <div className="flex items-center gap-3 flex-wrap">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        className="cursor-pointer px-5 py-2.5 rounded-full border border-[var(--accent)] bg-[var(--accent)] text-black text-xs md:text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors inline-flex items-center gap-2 outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <span>Live Demo</span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-3.5 h-3.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                          />
                        </svg>
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        className="cursor-pointer px-5 py-2.5 rounded-full border border-white/30 text-white text-xs md:text-sm hover:bg-white hover:text-black transition-colors inline-flex items-center gap-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                      >
                        <span>GitHub</span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                        </svg>
                      </a>
                    )}
                  </div>
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
