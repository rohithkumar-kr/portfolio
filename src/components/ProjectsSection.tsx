
"use client";

import Image from "next/image";
import React from "react";
import ScrollReveal from "./ScrollReveal";
import { portfolioData, Project } from "@/data/portfolio";

function hasValidLink(url?: string) {
  return Boolean(url && url.trim() !== "" && url.trim() !== "#");
}


function ProjectVisualPreview({ project }: { project: Project }) {
  const imageMap: Record<string, string> = {
    "01": "/projects/kaiken.png",
    "02": "/projects/certiguard.png",
    "03": "/projects/student-analyzer.png",
  };

  const imageSrc = imageMap[project.number];

  return (
    <div className="relative w-full h-full min-h-[250px] overflow-hidden rounded-2xl bg-[#0a0a0c]">
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={`${project.name} screenshot`}
          fill
          priority={project.number === "01"}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-gray-500">
          Project image unavailable
        </div>
      )}

      {/* Subtle overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />

      {/* Border */}
      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 pointer-events-none" />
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

        {/* SECTION HEADER */}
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

          <ScrollReveal
            direction="right"
            delay={100}
            className="w-full lg:w-5/12 flex flex-col items-start lg:pt-4"
          >
            <p className="text-gray-300 text-sm md:text-base font-light leading-relaxed mb-5 max-w-lg">
              Production-focused web applications and machine learning engineering, built with robust architectures, clear data modeling, and attention to user interaction.
            </p>

            <a
              href="#contact"
              className="cursor-pointer px-5 py-2.5 rounded-full border border-[var(--accent)] bg-[var(--accent)] text-black font-semibold text-xs md:text-sm hover:bg-[var(--accent-hover)] transition-all flex items-center gap-2 outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Get In Touch</span>
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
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

        {/* PROJECT CARDS */}
        <div className="flex flex-col gap-18 lg:gap-28 w-full">
          {portfolioData.projects.map((project, index) => {
            const imageIsLeft = index % 2 === 0;

            // Image enters from the side where it is positioned.
            const imageDirection = imageIsLeft ? "left" : "right";

            // Project number, title, description and links enter from the opposite side.
            const detailsDirection = imageIsLeft ? "right" : "left";

            const showDemo = hasValidLink(project.demoUrl);
            const showGithub = hasValidLink(project.repoUrl);

            return (
              <div
                key={project.name}
                className={`flex flex-col ${
                  imageIsLeft ? "lg:flex-row" : "lg:flex-row-reverse"
                } items-stretch justify-between gap-10 lg:gap-14 w-full group`}
              >
                {/* PROJECT IMAGE / PREVIEW */}
                <ScrollReveal
                  direction={imageDirection}
                  delay={index * 120}
                  className="w-full lg:w-6/12 relative aspect-[16/11] rounded-2xl overflow-hidden border border-white/10 group-hover:border-white/25 transition-all duration-500 shadow-2xl bg-[#09090b]"
                >
                  <ProjectVisualPreview project={project} />

                  <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl pointer-events-none" />
                </ScrollReveal>

                {/* PROJECT DETAILS */}
                <ScrollReveal
                  direction={detailsDirection}
                  delay={index * 120 + 100}
                  className="w-full lg:w-5/12 flex flex-col justify-center items-start"
                >
                  {/* PROJECT NUMBER AND SUBTITLE */}
                  <div className="flex items-center gap-3 mb-2.5 flex-wrap">
                    <span className="text-[var(--accent)] text-xs font-bold tracking-widest uppercase font-mono">
                      Project {project.number}
                    </span>

                    <span className="h-px w-6 bg-white/20" />

                    <span className="text-gray-400 text-xs font-mono">
                      {project.subtitle}
                    </span>
                  </div>

                  {/* PROJECT TITLE */}
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight uppercase mb-3.5 group-hover:text-[var(--accent)] transition-colors duration-300">
                    {project.name}
                  </h3>

                  {/* PROJECT DESCRIPTION */}
                  <p className="text-gray-300 text-sm md:text-base font-light leading-relaxed mb-5 max-w-xl">
                    {project.description}
                  </p>

                  {/* TECHNOLOGIES */}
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

                  {/* PROJECT LINKS */}
                  {(showDemo || showGithub) && (
                    <div className="flex items-center gap-3 flex-wrap">

                      {/* LIVE DEMO: only rendered for a real URL */}
                      {showDemo && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cursor-pointer px-5 py-2.5 rounded-full border border-[var(--accent)] bg-[var(--accent)] text-black text-xs md:text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors inline-flex items-center gap-2 outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                          <span>Live Demo</span>
                          <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                            />
                          </svg>
                        </a>
                      )}

                      {/* GITHUB */}
                      {showGithub && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cursor-pointer px-5 py-2.5 rounded-full border border-white/30 text-white text-xs md:text-sm hover:bg-white hover:text-black transition-colors inline-flex items-center gap-2 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        >
                          <span>GitHub</span>
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                          </svg>
                        </a>
                      )}
                    </div>
                  )}
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
