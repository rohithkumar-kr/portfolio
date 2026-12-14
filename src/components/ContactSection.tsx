
"use client";

import React from "react";
import ScrollReveal from "./ScrollReveal";
import { portfolioData } from "@/data/portfolio";

interface ContactRowProps {
  label: string;
  value: string;
  href?: string;
}

function ContactRow({ label, value, href }: ContactRowProps) {
  const content = (
    <div className="relative z-10 flex items-center justify-between w-full gap-4">
      <div className="flex flex-col min-w-0">
        <span className="text-[10px] uppercase tracking-[0.28em] text-gray-400 mb-1.5 font-mono transition-colors duration-200 group-hover/row:text-[var(--accent)]">
          {label}
        </span>

        <span className="text-sm md:text-base tracking-wide text-white/90 group-hover/row:text-white transition-all duration-200 group-hover/row:translate-x-1 truncate">
          {value}
        </span>
      </div>

      {href && (
        <svg
          className="w-4 h-4 shrink-0 text-gray-400 transition-all duration-200 group-hover/row:translate-x-1 group-hover/row:-translate-y-1 group-hover/row:text-[var(--accent)]"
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
    "group/row relative flex items-center justify-between px-6 md:px-8 py-6 md:py-7 overflow-hidden transition-colors duration-200";

  if (href) {
    return (
      <a
        href={href}
        className={`${baseClasses} hover:bg-white/[0.07] focus-visible:bg-white/[0.07] focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[var(--accent)] outline-none`}
      >
        <span className="absolute left-0 top-0 h-full w-[3px] bg-[var(--accent)] scale-y-0 group-hover/row:scale-y-100 transition-transform duration-200 origin-center" />

        <span className="absolute inset-0 bg-gradient-to-r from-white/[0.04] to-transparent opacity-0 group-hover/row:opacity-100 transition-opacity duration-200 pointer-events-none" />

        {content}
      </a>
    );
  }

  return (
    <div className={`${baseClasses} hover:bg-white/[0.06]`}>
      <span className="absolute left-0 top-0 h-full w-[3px] bg-[var(--accent)] scale-y-0 group-hover/row:scale-y-100 transition-transform duration-200 origin-center" />

      <span className="absolute inset-0 bg-gradient-to-r from-white/[0.04] to-transparent opacity-0 group-hover/row:opacity-100 transition-opacity duration-200 pointer-events-none" />

      {content}
    </div>
  );
}

export default function ContactSection() {
  const contact = portfolioData.contact;

  const socialButtonClasses =
    "group/social h-11 px-5 rounded-full border border-white/20 bg-white/[0.06] backdrop-blur-md inline-flex items-center justify-center gap-2.5 text-xs text-gray-200 transition-all duration-200 ease-out hover:text-black hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(0,0,0,0.25)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]";

  return (
    <section
      id="contact"
      className="nav-section relative min-h-screen text-white font-sans flex flex-col justify-between overflow-hidden isolate bg-[#050505]"
    >
      {/* =========================================
          BACKGROUND VIDEO
      ========================================= */}

      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        >
          <source
            src="/assets/contact_bg.mp4"
            type="video/mp4"
          />
        </video>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Top and bottom gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/70 via-transparent to-[#050505]/80" />

        {/* Side vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/40 via-transparent to-[#050505]/40" />
      </div>

      {/* =========================================
          MAIN CONTACT CONTENT
      ========================================= */}

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-16 pt-20 md:pt-24 pb-16 flex-1 flex items-center">
        <div className="w-full flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">

          {/* =========================================
              LEFT COLUMN
          ========================================= */}

          <ScrollReveal
            direction="left"
            className="w-full lg:w-6/12 flex flex-col items-start"
          >
            {/* Availability Status */}
            <div className="mb-6">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/30 backdrop-blur-md px-4 py-2 text-[10px] md:text-[11px] uppercase tracking-[0.26em] text-gray-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 animate-halo" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>

                {portfolioData.status}
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-[clamp(2.8rem,6vw,5.8rem)] font-black tracking-tight drop-shadow-2xl mb-6 leading-[0.95] uppercase">
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500">
                Get in touch
              </span>
            </h2>

            {/* Description */}
            <p className="text-gray-300 text-sm md:text-base font-light leading-relaxed max-w-md mb-9">
              {contact.note}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">

              {/* Email */}
              <a
                href={`mailto:${contact.emailPlaceholder}`}
                className="group px-6 py-3.5 rounded-full bg-[var(--accent)] text-black text-xs md:text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg transition-all duration-200 hover:bg-[var(--accent-hover)] hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,0,0,0.3)] outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Send an Email</span>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l9 6 9-6M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1z"
                  />
                </svg>
              </a>

              {/* GitHub */}
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group px-6 py-3.5 rounded-full border border-white/25 bg-black/20 text-white text-xs md:text-sm inline-flex items-center gap-2.5 backdrop-blur-md transition-all duration-200 hover:bg-white hover:text-black hover:border-white hover:-translate-y-0.5 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-200 group-hover:scale-110"
                >
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1.8 2.1 3.5 1.5.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>

                <span>GitHub Profile</span>

                <svg
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
              </a>
            </div>
          </ScrollReveal>

          {/* =========================================
              RIGHT COLUMN
              TWO-STAGE ANIMATION
          ========================================= */}

          {/* STAGE 1: GLASS PANEL FADES IN FIRST */}

          <ScrollReveal
            direction="right"
            delay={80}
            className="w-full lg:w-6/12 flex lg:items-center"
          >
            <div
              className="group/panel relative w-full rounded-2xl border border-white/[0.18] shadow-[0_8px_40px_rgba(0,0,0,0.35)] overflow-hidden divide-y divide-white/[0.12]"
              style={{
                backgroundColor: "rgba(10, 10, 10, 0.68)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
              }}
            >
              {/* STAGE 2: CONTENT FADES IN AFTER THE PANEL */}

              <ScrollReveal
                direction="right"
                delay={350}
                className="w-full"
              >
                {/* Email */}
                <ContactRow
                  label="Primary Email"
                  value={contact.emailPlaceholder}
                  href={`mailto:${contact.emailPlaceholder}`}
                />

                {/* Location */}
                <ContactRow
                  label="Current Location"
                  value={contact.location}
                />

                {/* Collaboration */}
                <ContactRow
                  label="Collaboration"
                  value="Open for full-stack & AI opportunities"
                />

                {/* Online Profiles */}
                <div className="relative z-10 px-6 md:px-8 py-6 overflow-hidden transition-colors duration-200 hover:bg-white/[0.04]">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-gray-400 mb-4 font-mono transition-colors duration-200 group-hover/panel:text-gray-300">
                    Online Profiles
                  </p>

                  <div className="flex items-center gap-3 flex-wrap">

                    {/* GitHub */}
                    <a
                      href={contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Profile"
                      className={socialButtonClasses}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="shrink-0 transition-transform duration-200 group-hover/social:scale-110"
                      >
                        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1.8 2.1 3.5 1.5.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                      </svg>

                      <span>GitHub</span>
                    </a>

                    {/* LinkedIn */}
                    <a
                      href={contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn Profile"
                      className={socialButtonClasses}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="shrink-0 transition-transform duration-200 group-hover/social:scale-110"
                      >
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect width="4" height="12" x="2" y="9" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>

                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* =========================================
          FOOTER
      ========================================= */}

      <footer className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-16 pb-8">
        <ScrollReveal
          delay={50}
          className="border-t border-white/15 pt-6 flex flex-col-reverse md:flex-row md:items-center justify-between gap-5 text-xs text-gray-400"
        >
          <p>
            &copy; 2026 {portfolioData.name}. All rights reserved.
          </p>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <a href="#home" className="hover:text-white transition-colors duration-200">
              Home
            </a>

            <a href="#about" className="hover:text-white transition-colors duration-200">
              About
            </a>

            <a href="#service" className="hover:text-white transition-colors duration-200">
              Services
            </a>

            <a href="#project" className="hover:text-white transition-colors duration-200">
              Projects
            </a>

            <a href="#components" className="hover:text-white transition-colors duration-200">
              Components
            </a>

            <a href="#contact" className="hover:text-white transition-colors duration-200">
              Contact
            </a>
          </nav>
        </ScrollReveal>
      </footer>
    </section>
  );
}
