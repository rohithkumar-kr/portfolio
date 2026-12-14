
"use client";

import React, {
  useState,
  useRef,
  useCallback,
  useEffect,
} from "react";

import ScrollReveal from "./ScrollReveal";

interface ComponentItem {
  id: string;
  category: string;
  name: string;
  tagline: string;
  description: string;
  tech: string;
  link: string;
}

const components: ComponentItem[] = [
  {
    id: "PART-01",
    category: "Canvas / Animation",
    name: "Portrait Particle Engine",
    tagline: "Dynamic Canvas Portrait",
    description:
      "Transforms portrait images into animated grayscale circular particles with smooth entrance animations and interactive mouse movement.",
    tech: "HTML5 Canvas · TypeScript",
    link: "#home",
  },
  {
    id: "PART-02",
    category: "UI Component",
    name: "Interactive Services Accordion",
    tagline: "Expandable Service Interface",
    description:
      "Expandable service rows with smooth transitions, dynamic active states, interactive hover effects, and responsive styling.",
    tech: "React · Tailwind CSS",
    link: "#service",
  },
  {
    id: "PART-03",
    category: "Motion / Interaction",
    name: "Bidirectional Scroll Reveal",
    tagline: "Scroll-Based Animation",
    description:
      "Elements smoothly appear as visitors scroll down and reverse their animations when scrolling back up.",
    tech: "React · Intersection Observer",
    link: "#about",
  },
  {
    id: "PART-04",
    category: "Layout / Animation",
    name: "Alternating Project Showcase",
    tagline: "Dynamic Project Presentation",
    description:
      "A responsive project layout with alternating image positions, animated content reveals, and interactive project links.",
    tech: "Next.js · React · Tailwind",
    link: "#project",
  },
  {
    id: "PART-05",
    category: "CSS Animation",
    name: "Infinite Ticker Marquee",
    tagline: "Continuous Scrolling Track",
    description:
      "A continuously moving horizontal content track with smooth looping, gradient edge masking, and hover interactions.",
    tech: "CSS · Keyframes",
    link: "#components",
  },
  {
    id: "PART-06",
    category: "Navigation / Interaction",
    name: "Interactive Component Shelf",
    tagline: "Horizontal Carousel System",
    description:
      "A horizontal carousel with smooth scrolling, keyboard navigation, active indicators, and previous and next controls.",
    tech: "React · TypeScript · CSS",
    link: "#components",
  },
];

export default function ComponentsShelf() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);

  // Keep active index synchronized.
  const updateActiveIndex = useCallback((index: number) => {
    activeIndexRef.current = index;
    setActiveIndex(index);
  }, []);

  // Scroll to a specific card.
  const scrollToIndex = useCallback(
    (index: number, smooth = true) => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const nextIndex =
        ((index % components.length) + components.length) %
        components.length;

      const target = container.children[
        nextIndex
      ] as HTMLElement;

      if (!target) return;

      const targetLeft =
        target.offsetLeft - container.offsetLeft;

      container.scrollTo({
        left: targetLeft,
        behavior: smooth ? "smooth" : "auto",
      });

      updateActiveIndex(nextIndex);
    },
    [updateActiveIndex]
  );

  // Detect the currently visible card.
  const handleScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const containerLeft =
      container.getBoundingClientRect().left;

    let closestIndex = 0;
    let minDistance = Infinity;

    Array.from(container.children).forEach((child, index) => {
      const element = child as HTMLElement;

      const distance = Math.abs(
        element.getBoundingClientRect().left - containerLeft
      );

      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    if (activeIndexRef.current !== closestIndex) {
      updateActiveIndex(closestIndex);
    }
  }, [updateActiveIndex]);

  // Auto-scroll every 2 seconds.
  useEffect(() => {
    if (isHovered) return;

    const interval = window.setInterval(() => {
      const nextIndex =
        (activeIndexRef.current + 1) % components.length;

      scrollToIndex(nextIndex);
    }, 2000);

    return () => window.clearInterval(interval);
  }, [isHovered, scrollToIndex]);

  // Handle mouse-wheel scrolling without moving the webpage.
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleNativeWheel = (event: WheelEvent) => {
      // Only intercept the wheel when the pointer is over the shelf.
      event.preventDefault();
      event.stopPropagation();

      const amount =
        Math.abs(event.deltaY) > Math.abs(event.deltaX)
          ? event.deltaY
          : event.deltaX;

      container.scrollLeft += amount;
    };

    container.addEventListener("wheel", handleNativeWheel, {
      passive: false,
    });

    return () => {
      container.removeEventListener("wheel", handleNativeWheel);
    };
  }, []);

  // Manual navigation.
  const nextCard = () => {
    scrollToIndex(activeIndexRef.current + 1);
  };

  const prevCard = () => {
    scrollToIndex(activeIndexRef.current - 1);
  };

  // Keyboard navigation.
  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>
  ) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextCard();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prevCard();
    }
  };

  return (
    <section
      id="components"
      className="nav-section w-full min-h-screen bg-[#050505] text-white pt-24 md:pt-28 pb-24 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto w-full flex flex-col lg:flex-row lg:items-start gap-6 px-4 sm:px-6 md:px-12 xl:px-16">

        {/* LEFT INFORMATION PANEL */}

        <ScrollReveal
          direction="left"
          className="w-full lg:w-[320px] xl:w-[380px] shrink-0 flex flex-col"
        >
          <div className="bg-white/[0.04] p-7 md:p-9 border-t-2 border-[var(--accent)] rounded-t-xl">
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.32em] text-gray-500 block mb-4 font-mono">
              Component Architecture
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight mb-5">
              Interface parts built with precision.
            </h2>

            <p className="text-gray-400 text-sm font-light leading-relaxed">
              An interactive collection of interface systems,
              animations, and reusable components I&apos;ve designed
              and developed while building modern web experiences.
            </p>

            <div className="flex flex-wrap gap-2 mt-7">
              {["React", "TypeScript", "Next.js", "CSS"].map(
                (technology) => (
                  <span
                    key={technology}
                    className="px-3 py-1.5 border border-white/10 rounded-full text-[10px] font-mono text-gray-400"
                  >
                    {technology}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mt-3 bg-white/[0.04] p-6 rounded-b-xl border-b border-white/10">
            <a
              href="#project"
              className="group px-5 py-3 bg-[var(--accent)] text-black text-xs font-bold tracking-[0.12em] uppercase hover:bg-[var(--accent-hover)] transition-all inline-flex items-center gap-2 rounded-full"
            >
              <span>Explore Projects</span>

              <svg
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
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
              className="px-5 py-3 border border-white/20 text-white text-xs font-semibold tracking-[0.12em] uppercase hover:bg-white hover:text-black transition-all rounded-full"
            >
              Get In Touch
            </a>
          </div>
        </ScrollReveal>

        {/* RIGHT INTERACTIVE COMPONENT SHELF */}

        <ScrollReveal
          direction="right"
          delay={120}
          className="flex-1 min-w-0 flex flex-col bg-white/[0.025] p-5 md:p-8 rounded-2xl border border-white/[0.07] gap-5"
        >
          {/* SHELF HEADER */}

          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div>
              <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                Interactive Shelf
              </span>

              <p className="text-[10px] text-gray-600 font-mono mt-1">
                {components.length} INTERFACE COMPONENTS
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevCard}
                aria-label="Previous component"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-gray-300 hover:text-white hover:border-white/50 transition-all"
              >
                ←
              </button>

              <button
                type="button"
                onClick={nextCard}
                aria-label="Next component"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-gray-300 hover:text-white hover:border-white/50 transition-all"
              >
                →
              </button>
            </div>
          </div>

          {/* COMPONENT CARDS */}

          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="region"
            aria-label="Component carousel. Use arrow keys to navigate."
            className="flex items-stretch gap-4 sm:gap-5 py-2 overflow-x-auto overscroll-contain snap-x snap-mandatory cursor-grab active:cursor-grabbing outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] rounded-lg [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {components.map((item, index) => {
              const isActive = activeIndex === index;

              return (
                <article
                  key={item.id}
                  onClick={() => scrollToIndex(index)}
                  className="relative shrink-0 snap-start flex flex-col w-[270px] sm:w-[310px] lg:w-[330px] min-h-[310px] cursor-pointer"
                >
                  <div
                    className={`relative w-full h-full text-left bg-[#0c0c0e] border transition-all duration-500 rounded-xl overflow-hidden flex flex-col justify-between p-5 sm:p-6 ${
                      isActive
                        ? "border-[var(--accent)]/60 shadow-[0_0_30px_-8px_rgba(232,228,220,0.18)]"
                        : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    {/* ACTIVE TOP ACCENT */}

                    <div
                      className={`absolute top-0 left-0 h-[2px] bg-[var(--accent)] transition-all duration-500 ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />

                    {/* CARD CONTENT */}

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <span className="text-[10px] uppercase font-mono tracking-widest text-[var(--accent)] font-bold">
                          {item.id}
                        </span>

                        <span className="text-[9px] sm:text-[10px] font-mono tracking-wider px-2 py-1 rounded bg-white/[0.06] text-gray-400 whitespace-nowrap">
                          {item.category}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-2 leading-snug">
                        {item.name}
                      </h3>

                      <p className="text-xs text-gray-500 font-mono mb-4">
                        {item.tagline}
                      </p>

                      <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* CARD FOOTER */}

                    <div className="pt-4 mt-6 border-t border-white/[0.08] flex items-center justify-between gap-3">
                      <span className="text-[9px] sm:text-[10px] font-mono text-gray-500 uppercase leading-relaxed">
                        {item.tech}
                      </span>

                      <a
                        href={item.link}
                        onClick={(event) => event.stopPropagation()}
                        className="shrink-0 text-[10px] sm:text-[11px] font-mono uppercase text-[var(--accent)] flex items-center gap-1 hover:text-white transition-colors"
                      >
                        Inspect
                        <span>↗</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* PAGINATION */}

          <div className="flex items-center justify-between gap-4 pt-3">
            <div className="flex gap-1.5 items-center">
              {components.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToIndex(index)}
                  aria-label={`Go to ${item.name}`}
                  aria-current={
                    index === activeIndex ? "true" : undefined
                  }
                  className={`h-1 rounded-full transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    index === activeIndex
                      ? "w-8 bg-[var(--accent)]"
                      : "w-2 bg-white/20 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>

            <span className="text-[10px] sm:text-[11px] tracking-widest text-gray-500 font-mono tabular-nums">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(components.length).padStart(2, "0")}
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
