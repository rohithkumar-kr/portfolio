"use client";

import React, { useRef, useEffect, useState } from "react";

/**
 * HIGH-PERFORMANCE PORTRAIT PARTICLES (Phase 1.4 Enhanced Scale)
 *
 * Performance Architecture:
 * 1. Single sample: Source image is processed once into normalized particle templates.
 * 2. Dominant visual scale: Increased proportional dimensions by 35-50% with vertical bust placement.
 * 3. Zero per-frame allocations: No string templates, no array/object creation in the render loop.
 * 4. Batch drawing: Grouped by color bucket with path batching for near-zero draw calls.
 * 5. Fast spatial check: Squared-distance mouse test avoids Math.sqrt on non-interacting particles.
 * 6. Lifecycle awareness: Automatic pause when hero is off-screen or tab is hidden.
 * 7. DPR capped at 1.5 to prevent high-DPI fill rate bottlenecks.
 */

interface RawParticle {
  // Normalized 0..1 coordinates relative to portrait frame
  nx: number;
  ny: number;
  baseAlpha: number;
  size: number;
  colorIdx: number; // 0: highlight, 1: silver, 2: slate, 3: dark slate
  isField: boolean;
  driftSpeed: number;
  driftRadius: number;
  phase: number;
}

interface ActiveParticle {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  originX: number;
  originY: number;
  size: number;
  baseAlpha: number;
  currentAlpha: number;
  colorIdx: number;
  isField: boolean;
  driftSpeed: number;
  driftRadius: number;
  phase: number;
}

// 4 curated color buckets (Hex strings for canvas engine without per-frame string allocation)
const PALETTE_COLORS = [
  "#ffffff", // 0: Pure bright bone/white
  "#e2e8f0", // 1: Silver mid-tone
  "#94a3b8", // 2: Slate contour
  "#64748b", // 3: Medium slate shadow (keeps body filled and connected)
];

interface PortraitParticlesProps {
  src?: string;
  className?: string;
  onRevealComplete?: () => void;
}

export default function PortraitParticles({
  src = "/assets/hero_center.png",
  className = "",
  onRevealComplete,
}: PortraitParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number = 0;
    let isDestroyed = false;
    let isVisible = true;
    let isTabVisible = true;
    let startTime = performance.now();
    let hasNotifiedReveal = false;

    // Cached dimensions to avoid getBoundingClientRect() in the hot render loop
    let canvasW = 0;
    let canvasH = 0;

    // Mouse state
    const mouse = { x: -9999, y: -9999, active: false };

    // Normalized particle templates (calculated once on image load)
    let rawTemplates: RawParticle[] = [];
    // Active particles with pixel coordinates
    let particles: ActiveParticle[] = [];

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Sample source image ONCE into normalized templates
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    img.onerror = () => {
      console.warn("Portrait source asset could not be loaded:", src);
      setImageError(true);
    };

    img.onload = () => {
      if (isDestroyed) return;
      sampleImageToTemplates(img);
      updateCanvasDimensions();
      projectParticles();
      startLoop();
    };

    const sampleImageToTemplates = (image: HTMLImageElement) => {
      const natW = image.naturalWidth || 400;
      const natH = image.naturalHeight || 500;

      // Sample on an offscreen canvas sized to capture high-fidelity contours
      const offscreenW = 200;
      const offscreenH = Math.round(offscreenW * (natH / natW));

      const offCanvas = document.createElement("canvas");
      offCanvas.width = offscreenW;
      offCanvas.height = offscreenH;
      const offCtx = offCanvas.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return;

      offCtx.drawImage(image, 0, 0, offscreenW, offscreenH);
      const imgData = offCtx.getImageData(0, 0, offscreenW, offscreenH).data;

      rawTemplates = [];

      const screenW = typeof window !== "undefined" ? window.innerWidth : 1200;
      const isMobile = screenW < 640;
      const isTablet = screenW >= 640 && screenW < 1024;
      const step = isMobile ? 3 : 2;

      // 1. Core Silhouette Particles across head, shoulders, and chest
      // Staggered hexagonal sampling ensures uniform, continuous distribution without linear gaps
      for (let y = 0; y < offscreenH; y += step) {
        const xOffset = Math.floor(y / step) % 2 === 1 ? 1 : 0;
        for (let x = xOffset; x < offscreenW; x += step) {
          const idx = (y * offscreenW + x) * 4;
          const a = imgData[idx + 3] / 255;
          if (a < 0.20) continue; // Outside silhouette boundary

          const r = imgData[idx];
          const g = imgData[idx + 1];
          const b = imgData[idx + 2];
          const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

          // Normalized coords 0..1 inside the portrait bounding box
          const nx = x / offscreenW;
          const ny = y / offscreenH;

          // Natural lower-torso gradual dissolution into the dark background
          if (ny > 0.82) {
            const fadeChance = Math.max(0.06, 1 - (ny - 0.82) / 0.18);
            if (Math.random() > fadeChance) continue;
          }

          // Region identification
          const isFace = ny < 0.42 && Math.abs(nx - 0.5) < 0.28;

          let colorIdx = 2; // slate default
          let pSize = isMobile ? 1.4 : 1.95;

          if (brightness > 0.40) {
            colorIdx = 0; // pure bright bone/white
            pSize = isMobile ? 1.7 : isFace ? 2.35 : 2.15;
          } else if (brightness > 0.24) {
            colorIdx = 1; // silver mid-tone
            pSize = isMobile ? 1.55 : 2.05;
          } else if (brightness > 0.13) {
            colorIdx = 2; // slate contour
            pSize = isMobile ? 1.4 : 1.9;
          } else {
            colorIdx = 3; // visible medium slate shadow (fills torso & hair with no empty gaps)
            pSize = isMobile ? 1.3 : 1.75;
          }

          const baseAlpha = isFace ? 0.95 : 0.85;

          rawTemplates.push({
            nx,
            ny,
            baseAlpha,
            size: pSize,
            colorIdx,
            isField: false,
            driftSpeed: 0.25 + Math.random() * 0.3,
            driftRadius: 0.3 + Math.random() * 0.45,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }

      // 2. Ambient Scattered Halo Field (restrained ambient particles)
      const fieldCount = isMobile ? 25 : isTablet ? 45 : 60;
      for (let i = 0; i < fieldCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const rad = 0.32 + Math.pow(Math.random(), 1.5) * 0.75;
        const nx = 0.5 + Math.cos(angle) * rad;
        const ny = 0.45 + Math.sin(angle) * rad * 0.9;

        if (nx < -0.15 || nx > 1.15 || ny < -0.12 || ny > 1.15) continue;

        const distFromCenter = Math.hypot(nx - 0.5, ny - 0.45);
        const alpha = Math.max(0.04, Math.min(0.22, (1 - distFromCenter / 1.1) * 0.24));

        const colorIdx = Math.random() > 0.6 ? 1 : Math.random() < 0.3 ? 3 : 2;

        rawTemplates.push({
          nx,
          ny,
          baseAlpha: alpha,
          size: Math.random() > 0.75 ? 1.3 : 1.0,
          colorIdx,
          isField: true,
          driftSpeed: 0.2 + Math.random() * 0.35,
          driftRadius: 0.8 + Math.random() * 1.2,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const updateCanvasDimensions = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.floor(rect.width);
      const h = Math.floor(rect.height);
      if (w < 20 || h < 20) return;

      canvasW = w;
      canvasH = h;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const projectParticles = () => {
      if (!rawTemplates.length || canvasW < 20 || canvasH < 20) return;

      const isMobile = canvasW < 640;
      const isTablet = canvasW >= 640 && canvasW < 1024;
      const isShortScreen = canvasH < 680;

      // Enlarged by 25-35% for noticeable prominence across head, shoulders, and chest
      // Desktop: height up to 1020px; Tablet: up to 800px; Mobile: up to 580px
      const maxH = canvasH * (isShortScreen ? 0.96 : 1.14);
      let drawH = Math.max(
        380,
        Math.min(maxH, isMobile ? 580 : isTablet ? 800 : 1020)
      );

      // Exact aspect ratio matching 1122x1402 source asset (prevents any stretching or distortion)
      const assetRatio = 0.8003;
      let drawW = drawH * assetRatio;
      const maxAllowedW = canvasW * (isMobile ? 0.98 : 0.92);
      if (drawW > maxAllowedW) {
        drawW = maxAllowedW;
        drawH = drawW / assetRatio;
      }

      const startX = Math.floor((canvasW - drawW) / 2);

      // Positioning:
      // The head sits in the upper-middle region of the hero (starting ~40-50px down on desktop)
      // The shoulders and upper chest extend broadly behind the main heading
      // The lower chest and torso extend toward the bottom and fade into the background
      let startY = Math.floor(canvasH * (isShortScreen ? 0.02 : 0.04));
      if (startY + drawH < canvasH * 0.92) {
        startY = Math.floor(canvasH * 0.05);
      }
      if (startY + drawH > canvasH + 60) {
        startY = Math.max(20, canvasH - drawH + 40);
      }

      particles = new Array(rawTemplates.length);

      for (let i = 0; i < rawTemplates.length; i++) {
        const t = rawTemplates[i];
        const homeX = startX + t.nx * drawW;
        const homeY = startY + t.ny * drawH;

        // Dispersed origin for entrance
        const angle = Math.random() * Math.PI * 2;
        const disperseDist = (40 + Math.random() * 130) * (isMobile ? 0.4 : 1);
        const originX = prefersReducedMotion
          ? homeX
          : homeX + Math.cos(angle) * disperseDist;
        const originY = prefersReducedMotion
          ? homeY
          : homeY + Math.sin(angle) * disperseDist;

        particles[i] = {
          homeX,
          homeY,
          x: originX,
          y: originY,
          originX,
          originY,
          size: t.size,
          baseAlpha: t.baseAlpha,
          currentAlpha: prefersReducedMotion ? t.baseAlpha : 0,
          colorIdx: t.colorIdx,
          isField: t.isField,
          driftSpeed: t.driftSpeed,
          driftRadius: t.driftRadius,
          phase: t.phase,
        };
      }
    };

    // Hot Render Loop: Fast, Zero Garbage, Batch Paths
    const render = (time: number) => {
      if (isDestroyed) return;

      if (!isVisible || !isTabVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const elapsed = (time - startTime) * 0.001;
      const progress = prefersReducedMotion
        ? 1
        : Math.min(1, Math.max(0, elapsed / 1.5));
      const ease = 1 - Math.pow(1 - progress, 3);

      if (!hasNotifiedReveal && progress >= 0.95) {
        hasNotifiedReveal = true;
        if (onRevealComplete) onRevealComplete();
      }

      ctx.clearRect(0, 0, canvasW, canvasH);

      const mouseInfluenceRadius = 75;
      const radiusSq = mouseInfluenceRadius * mouseInfluenceRadius;
      const maxMousePush = 15;
      const hasActiveMouse = mouse.active;

      // 4 color passes with batched rects and tailored depth alphas
      const BUCKET_ALPHAS = [0.95, 0.88, 0.78, 0.65];

      for (let c = 0; c < 4; c++) {
        ctx.fillStyle = PALETTE_COLORS[c];
        ctx.beginPath();

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (p.colorIdx !== c) continue;

          if (progress < 1) {
            p.x = p.originX + (p.homeX - p.originX) * ease;
            p.y = p.originY + (p.homeY - p.originY) * ease;
            p.currentAlpha = p.baseAlpha * ease;
          } else {
            p.currentAlpha = p.baseAlpha;

            // Ambient sinusoidal drift
            const driftX =
              Math.sin(elapsed * p.driftSpeed + p.phase) * p.driftRadius;
            const driftY =
              Math.cos(elapsed * (p.driftSpeed * 0.8) + p.phase) * p.driftRadius;

            let targetX = p.homeX + driftX;
            let targetY = p.homeY + driftY;

            // Fast squared-distance mouse repulsion
            if (hasActiveMouse) {
              const dx = p.x - mouse.x;
              const dy = p.y - mouse.y;
              const distSq = dx * dx + dy * dy;

              if (distSq < radiusSq && distSq > 0.01) {
                const dist = Math.sqrt(distSq);
                const force = (1 - dist / mouseInfluenceRadius) * maxMousePush;
                targetX += (dx / dist) * force;
                targetY += (dy / dist) * force;
              }
            }

            // Spring return
            p.x += (targetX - p.x) * 0.14;
            p.y += (targetY - p.y) * 0.14;
          }

          ctx.rect(p.x, p.y, p.size, p.size);
        }

        ctx.globalAlpha = progress < 1 ? BUCKET_ALPHAS[c] * ease : BUCKET_ALPHAS[c];
        ctx.fill();
      }

      ctx.globalAlpha = 1.0;
      animationFrameId = requestAnimationFrame(render);
    };

    const startLoop = () => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(render);
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    let resizeTimer: NodeJS.Timeout;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!isDestroyed) {
          updateCanvasDimensions();
          projectParticles();
        }
      }, 100);
    };

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );

    observer.observe(container);
    document.addEventListener("visibilitychange", onVisibilityChange);
    container.addEventListener("mousemove", onMouseMove, { passive: true });
    container.addEventListener("mouseleave", onMouseLeave, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      isDestroyed = true;
      cancelAnimationFrame(animationFrameId);
      clearTimeout(resizeTimer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      container.removeEventListener("mousemove", onMouseMove);
      container.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [src, onRevealComplete]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full pointer-events-auto ${className}`}
      aria-label="Portrait particle silhouette"
      role="img"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      {imageError && (
        <div className="absolute inset-0 flex items-center justify-center text-xs text-gray-500 font-mono">
          Portrait Asset (/assets/hero_center.png)
        </div>
      )}
    </div>
  );
}
