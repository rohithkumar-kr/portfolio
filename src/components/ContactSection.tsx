"use client";

import React from "react";
import ScrollReveal from "./ScrollReveal";
import { portfolioData } from "@/data/portfolio";

interface ContactRowProps {
  label: string;
  value: string;
  href?: string;
  badge?: string;
}

function ContactRow({ label, value, href, badge }: ContactRowProps) {
  const content = (
    <div className="flex items-center justify-between w-full">
      <div className="flex flex-col min-w-0 pr-4">
        <span className="text-[10px] uppercase tracking-[0.28em] text-gray-500 mb-1 font-mono">
          {label}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-sm md:text-base tracking-wide text-white/90 group-hover/row:text-white transition-colors truncate">
            {value}
          </span>
          {badge && (
            <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/[0.08] text-gray-400 shrink-0">
              {badge}
            </span>
          )}
        </div>
      </div>
      {href && (
        <svg
          className="w-4 h-4 shrink-0 text-gray-500 transition-transform duration-300 group-hover/row:translate-x-0.5 group-hover/row:text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7 17L17 7M8 7h9v9"
          />
        </svg>
      )}
    </div>
  );

  const baseClasses =
    "group/row flex items-center justify-between px-6 md:px-8 py-5 md:py-6 overflow-hidden transition-colors duration-300";

  if (href) {
    return (
      <a
        href={href}
        className={`${baseClasses} hover:bg-white/[0.05] focus-visible:bg-white/[0.05] focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[var(--accent)] outline-none`}
      >
        {content}
      </a>
    );
  }

  return <div className={baseClasses}>{content}</div>;
}

export default function ContactSection() {
  const contact = portfolioData.contact;

  return (
    <div
      id="contact"
      className="nav-section relative min-h-screen text-white font-sans flex flex-col justify-between overflow-hidden"
    >
      {/* Background Video with Dark Vignette */}
      <video
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-35 pointer-events-none"
      >
        <source src="/assets/contact_bg.mp4" type="video/mp4" />
      </video>

      {/* Atmospheric Overlays */}
      <div className="absolute inset-0 z-0 bg-black/80 pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] pointer-events-none" />

      {/* Main Contact Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-16 pt-10 md:pt-14 pb-12 flex-1 flex items-center">
        <div className="w-full flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          {/* Left Column: Heading & Note with ScrollReveal */}
          <ScrollReveal direction="left" className="w-full lg:w-6/12 flex flex-col items-start">
            {/* Status Indicator */}
            <div className="mb-5">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.06] backdrop-blur-md px-3.5 py-1.5 text-[10px] md:text-[11px] uppercase tracking-[0.26em] text-gray-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 animate-halo" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {portfolioData.status}
              </span>
            </div>

            {/* Gradient Headline */}
            <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-black tracking-tight drop-shadow-2xl mb-5 leading-[0.98] uppercase">
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#f8fafc] via-[#cbd5e1] to-[#475569]">
                Get in touch
              </span>
            </h2>

            <p className="text-gray-300 text-sm md:text-base font-light leading-relaxed max-w-md mb-7">
              {contact.note}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href={`mailto:${contact.emailPlaceholder}`}
                className="group px-6 py-3 rounded-full bg-[var(--accent)] text-black text-xs md:text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg transition-all duration-300 hover:bg-[var(--accent-hover)] outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Send an Email</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l9 6 9-6M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1z"
                  />
                </svg>
              </a>

              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full border border-white/20 text-white text-xs md:text-sm inline-flex items-center gap-2.5 backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-black hover:border-white outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <span>GitHub Profile</span>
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
            </div>
          </ScrollReveal>

          {/* Right Column: Glassmorphic Information Panel with ScrollReveal */}
          <ScrollReveal direction="right" delay={120} className="w-full lg:w-6/12 flex lg:items-center">
            <div className="w-full rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-2xl overflow-hidden divide-y divide-white/[0.08]">
              <ContactRow
                label="Primary Email"
                value={contact.emailPlaceholder}
                href={`mailto:${contact.emailPlaceholder}`}
                badge="Configurable"
              />
              <ContactRow
                label="Current Location"
                value={contact.location}
              />
              <ContactRow
                label="Collaboration"
                value="Open for full-stack & AI roles"
              />

              {/* Channels Row */}
              <div className="px-6 md:px-8 py-5 md:py-6 overflow-hidden">
                <p className="text-[10px] uppercase tracking-[0.28em] text-gray-500 mb-3 font-mono">
                  Online Profiles
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="h-10 px-4 rounded-full border border-white/10 bg-white/[0.05] flex items-center gap-2 text-xs text-gray-300 hover:text-white hover:bg-white/15 transition-all outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                    </svg>
                    <span>GitHub</span>
                  </a>

                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="h-10 px-4 rounded-full border border-white/10 bg-white/[0.05] flex items-center gap-2 text-xs text-gray-300 hover:text-white hover:bg-white/15 transition-all outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Footer with ScrollReveal */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-16 pb-8">
        <ScrollReveal
          delay={80}
          className="border-t border-white/10 pt-6 flex flex-col-reverse md:flex-row md:items-center justify-between gap-5 text-xs text-gray-400"
        >
          <p>
            &copy; 2026 {portfolioData.name}. All rights reserved.
          </p>
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <a
              href="#home"
              className="hover:text-white transition-colors duration-300 outline-none focus-visible:text-white"
            >
              Home
            </a>
            <a
              href="#about"
              className="hover:text-white transition-colors duration-300 outline-none focus-visible:text-white"
            >
              About
            </a>
            <a
              href="#service"
              className="hover:text-white transition-colors duration-300 outline-none focus-visible:text-white"
            >
              Services
            </a>
            <a
              href="#project"
              className="hover:text-white transition-colors duration-300 outline-none focus-visible:text-white"
            >
              Projects
            </a>
            <a
              href="#components"
              className="hover:text-white transition-colors duration-300 outline-none focus-visible:text-white"
            >
              Components
            </a>
            <a
              href="#contact"
              className="hover:text-white transition-colors duration-300 outline-none focus-visible:text-white"
            >
              Contact
            </a>
          </nav>
        </ScrollReveal>
      </footer>
    </div>
  );
}
