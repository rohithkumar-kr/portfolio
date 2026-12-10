"use client";

import React, { useRef, useEffect, useState } from "react";

// --------------------------------------------------
// CONFIGURATION
// --------------------------------------------------

const CONFIG = {
  // Crop (fractions of the photo). cropY1 controls how far down the body goes.
  // 0.62 = chest, 0.72 = jacket buttons (default), 0.80 = more of the jacket.
  cropX0: 0.1,
  cropX1: 0.9,
  cropY0: 0.02,
  cropY1: 0.72,

  // Sampling density (more dots = clearer image)
  offscreenW: 420,
  stepDesktop: 2,
  stepMobile: 3,

  // Background removal (mode is auto-detected from the top edge of the photo)
  bgWhiteMin: 205,
  bgChroma: 45,
  bgBlackMax: 35,

  // Tone / clarity
  gamma: 0.74, // balanced mid-tones for clearer facial and clothing detail
  floor: 0.07, // minimum brightness so dark suit/hair still show
  fineRadius: 2, // fine detail (eyes, brows, lips, collar edges)
  fineAmount: 0.9,
  coarseRadius: 9, // shape/volume (cheeks, lapels, shoulders)
  coarseAmount: 0.48,
  faceBoost: 1.2,

  // Dot size as a fraction of dot spacing (bigger range = crisper picture)
  dotMin: 0.13,
  dotMax: 0.52,

  // Fit: the figure runs slightly past the bottom of the hero and fades out,
  // so the body never looks cut off.
  topPad: 0.07, // fraction of hero height left above the head
  fitHeight: 1.06, // 1 = figure ends exactly at hero bottom
  bottomFadeStart: 0.86, // fade starts at this fraction of hero height
  bottomFadeEnd: 1.0,

  // Entrance animation
  entryDuration: 1.8,
  entryMaxDelay: 0.9,

  // Scroll animation
  scrollRange: 0.8,
  disperseMin: 180,
  disperseMax: 700,

  // Mouse interaction
  mouseRadius: 110,
  mousePush: 26,

  // Ambient particles
  fieldDesktop: 75,
  fieldTablet: 45,
  fieldMobile: 20,
};

// 6 grey levels, brightest to dimmest
const COLORS = ["#ffffff", "#ececec", "#cfcfcf", "#a8a8a8", "#7e7e7e", "#585858"];
const ALPHAS = [1, 1, 1, 0.95, 0.9, 0.85];
const BUCKETS = COLORS.length;

const TWO_PI = Math.PI * 2;

// --------------------------------------------------
// TYPES
// --------------------------------------------------

interface RawParticle {
  nx: number;
  ny: number;
  radius: number; // fraction of spacing (px for field particles)
  colorIdx: number;
  isField: boolean;
  speed: number;
  drift: number;
  phase: number;
}

interface Particle {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  originX: number;
  originY: number;
  dispX: number;
  dispY: number;
  radius: number;
  delay: number;
  speed: number;
  drift: number;
  phase: number;
}

interface Props {
  src?: string;
  className?: string;
  onRevealComplete?: () => void;
}

// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

export default function PortraitParticles({
  src = "/rohit.jpg",
  className = "",
  onRevealComplete,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const callbackRef = useRef(onRevealComplete);

  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    callbackRef.current = onRevealComplete;
  }, [onRevealComplete]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let destroyed = false;
    let visible = true;
    let tabVisible = true;

    let animationFrame = 0;
    let resizeTimer: ReturnType<typeof setTimeout>;

    let canvasW = 0;
    let canvasH = 0;

    let imageRatio = 0.85;
    let imageHeight = 1;
    let sampleStep = 2;

    let startTime = performance.now();
    let entryDone = false;
    let revealCalled = false;
    let cleared = false;

    let scrollSmooth = 0;

    const mouse = { x: -9999, y: -9999, active: false };

    let templates: RawParticle[] = [];
    let particles: Particle[] = [];

    const bucketStart: number[] = new Array(BUCKETS).fill(-1);
    const bucketEnd: number[] = new Array(BUCKETS).fill(0);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // --------------------------------------------------
    // LOAD IMAGE
    // --------------------------------------------------

    const image = new Image();

    image.onload = () => {
      if (destroyed) return;
      setImageError(false);
      createParticles(image);
      resizeCanvas();
      projectParticles();
      startTime = performance.now();
      startAnimation();
    };

    image.onerror = () => {
      if (!destroyed) setImageError(true);
      console.error("Unable to load portrait:", src);
    };

    image.src = src;

    // --------------------------------------------------
    // HELPERS
    // --------------------------------------------------

    const smoothstep = (e0: number, e1: number, v: number) => {
      const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0)));
      return t * t * (3 - 2 * t);
    };

    // --------------------------------------------------
    // CREATE PARTICLE TEMPLATES FROM THE IMAGE
    // --------------------------------------------------

    function createParticles(img: HTMLImageElement) {
      const originalW = img.naturalWidth;
      const originalH = img.naturalHeight;
      if (!originalW || !originalH) return;

      const sx = originalW * CONFIG.cropX0;
      const sy = originalH * CONFIG.cropY0;
      const sw = originalW * (CONFIG.cropX1 - CONFIG.cropX0);
      const sh = originalH * (CONFIG.cropY1 - CONFIG.cropY0);

      imageRatio = sw / sh;

      const w = CONFIG.offscreenW;
      const h = Math.round(w * (sh / sw));
      imageHeight = h;

      const offscreen = document.createElement("canvas");
      offscreen.width = w;
      offscreen.height = h;

      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return;

      offCtx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);

      const pixels = offCtx.getImageData(0, 0, w, h).data;
      const total = w * h;

      // --------------------------------------------------
      // BACKGROUND MODE (detected from the top edge only, so a dark suit
      // touching the bottom of the crop is never mistaken for background)
      // --------------------------------------------------

      let whiteTop = 0;
      let darkTop = 0;
      let clearTop = 0;

      for (let x = 0; x < w; x++) {
        const i = x * 4;
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const a = pixels[i + 3];
        const mn = Math.min(r, g, b);
        const mx = Math.max(r, g, b);
        if (a < 50) clearTop++;
        else if (mn >= CONFIG.bgWhiteMin && mx - mn <= CONFIG.bgChroma) whiteTop++;
        else if (mx <= CONFIG.bgBlackMax && mx - mn <= CONFIG.bgChroma) darkTop++;
      }

      type BgMode = "white" | "dark" | "clear";
      let mode: BgMode = "white";
      if (clearTop > w * 0.5) mode = "clear";
      else if (darkTop > whiteTop && darkTop > w * 0.5) mode = "dark";

      const isBackgroundLike = (p: number) => {
        const i = p * 4;
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const a = pixels[i + 3];
        if (a < 50) return true;
        if (mode === "clear") return false;
        const mn = Math.min(r, g, b);
        const mx = Math.max(r, g, b);
        if (mode === "white") {
          return mn >= CONFIG.bgWhiteMin && mx - mn <= CONFIG.bgChroma;
        }
        return mx <= CONFIG.bgBlackMax && mx - mn <= CONFIG.bgChroma;
      };

      const background = new Uint8Array(total);
      const stack = new Int32Array(total);
      let stackIndex = 0;

      const push = (p: number) => {
        if (background[p]) return;
        background[p] = 1;
        stack[stackIndex++] = p;
      };

      // Already-transparent pixels
      for (let p = 0; p < total; p++) {
        if (pixels[p * 4 + 3] < 50) background[p] = 1;
      }

      // Seed the flood fill from the image edges
      if (mode === "white") {
        for (let x = 0; x < w; x++) {
          if (isBackgroundLike(x)) push(x);
          const bottom = (h - 1) * w + x;
          if (isBackgroundLike(bottom)) push(bottom);
        }
        for (let y = 0; y < h; y++) {
          const left = y * w;
          const right = y * w + w - 1;
          if (isBackgroundLike(left)) push(left);
          if (isBackgroundLike(right)) push(right);
        }
      } else if (mode === "dark") {
        // Dark backdrop: only seed from the top and the upper sides
        for (let x = 0; x < w; x++) {
          if (isBackgroundLike(x)) push(x);
        }
        for (let y = 0; y < Math.floor(h * 0.3); y++) {
          const left = y * w;
          const right = y * w + w - 1;
          if (isBackgroundLike(left)) push(left);
          if (isBackgroundLike(right)) push(right);
        }
      }

      while (stackIndex > 0) {
        const p = stack[--stackIndex];
        const x = p % w;
        const y = Math.floor(p / w);

        if (x > 0 && !background[p - 1] && isBackgroundLike(p - 1)) push(p - 1);
        if (x < w - 1 && !background[p + 1] && isBackgroundLike(p + 1)) push(p + 1);
        if (y > 0 && !background[p - w] && isBackgroundLike(p - w)) push(p - w);
        if (y < h - 1 && !background[p + w] && isBackgroundLike(p + w)) push(p + w);
      }

      // --------------------------------------------------
      // LUMINANCE + AUTO LEVELS
      // --------------------------------------------------

      const luminance = new Float32Array(total);
      const histogram = new Uint32Array(256);
      let subjectCount = 0;

      for (let p = 0; p < total; p++) {
        if (background[p]) {
          luminance[p] = 0.03;
          continue;
        }
        const i = p * 4;
        const L =
          (0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2]) / 255;
        luminance[p] = L;
        histogram[Math.min(255, Math.floor(L * 255))]++;
        subjectCount++;
      }

      let low = 0;
      let high = 1;

      if (subjectCount > 0) {
        const lowTarget = subjectCount * 0.02;
        const highTarget = subjectCount * 0.98;
        let acc = 0;
        let lowFound = false;

        for (let i = 0; i < 256; i++) {
          acc += histogram[i];
          if (!lowFound && acc >= lowTarget) {
            low = i / 255;
            lowFound = true;
          }
          if (acc >= highTarget) {
            high = i / 255;
            break;
          }
        }
        if (high - low < 0.2) {
          low = 0;
          high = 1;
        }
      }

      const range = Math.max(0.01, high - low);

      // --------------------------------------------------
      // TWO-SCALE LOCAL CONTRAST (integral image box blur)
      // --------------------------------------------------

      const W1 = w + 1;
      const integral = new Float64Array(W1 * (h + 1));

      for (let y = 0; y < h; y++) {
        let rowSum = 0;
        for (let x = 0; x < w; x++) {
          rowSum += luminance[y * w + x];
          integral[(y + 1) * W1 + x + 1] = integral[y * W1 + x + 1] + rowSum;
        }
      }

      const blurAt = (x: number, y: number, R: number) => {
        const x0 = Math.max(0, x - R);
        const x1 = Math.min(w - 1, x + R);
        const y0 = Math.max(0, y - R);
        const y1 = Math.min(h - 1, y + R);
        const sum =
          integral[(y1 + 1) * W1 + x1 + 1] -
          integral[y0 * W1 + x1 + 1] -
          integral[(y1 + 1) * W1 + x0] +
          integral[y0 * W1 + x0];
        return sum / ((x1 - x0 + 1) * (y1 - y0 + 1));
      };

      // --------------------------------------------------
      // SAMPLE INTO DOTS
      // --------------------------------------------------

      const mobile = window.innerWidth < 640;
      const tablet = window.innerWidth >= 640 && window.innerWidth < 1024;

      sampleStep = mobile ? CONFIG.stepMobile : CONFIG.stepDesktop;
      templates = [];

      for (let y = 0; y < h; y += sampleStep) {
        const offset = Math.floor(y / sampleStep) % 2 ? 1 : 0;

        for (let x = offset; x < w; x += sampleStep) {
          const p = y * w + x;
          if (background[p]) continue;

          const nx = x / w;
          const ny = y / h;

          // Remove bright halo pixels hugging the cut-out edge
          if (mode === "white" && luminance[p] > 0.6) {
            const nearBackground =
              (x > 0 && background[p - 1]) ||
              (x < w - 1 && background[p + 1]) ||
              (y > 0 && background[p - w]) ||
              (y < h - 1 && background[p + w]);
            if (nearBackground) continue;
          }

          // Tone mapping
          const normalized = (luminance[p] - low) / range;
          const fine = (blurAt(x, y, CONFIG.fineRadius) - low) / range;
          const coarse = (blurAt(x, y, CONFIG.coarseRadius) - low) / range;

          let tone =
            normalized +
            CONFIG.fineAmount * (normalized - fine) +
            CONFIG.coarseAmount * (normalized - coarse);

          tone = Math.max(0, Math.min(1, tone));
          tone = Math.pow(tone, CONFIG.gamma);
          tone = CONFIG.floor + (1 - CONFIG.floor) * tone;

          const isFace = ny < 0.46 && Math.abs(nx - 0.5) < 0.26;
          if (isFace) {
            tone = Math.min(
              1,
              tone * (1 + (CONFIG.faceBoost - 1) * smoothstep(0.15, 0.45, tone))
            );
          }

          // Soft fade only at the left/right crop edges
          let fade = 1;
          const edge = Math.min(nx, 1 - nx);
          if (edge < 0.04) fade *= edge / 0.04;
          if (fade < 0.15) continue;
          if (fade < 1 && Math.random() > Math.pow(fade, 0.6)) continue;

          const radius = CONFIG.dotMin + (CONFIG.dotMax - CONFIG.dotMin) * tone;

          const colorIdx =
            tone > 0.8 ? 0 : tone > 0.62 ? 1 : tone > 0.46 ? 2 : tone > 0.3 ? 3 : tone > 0.16 ? 4 : 5;

          templates.push({
            nx,
            ny,
            radius,
            colorIdx,
            isField: false,
            speed: 0.2 + Math.random() * 0.2,
            drift: 0.15 + Math.random() * 0.2,
            phase: Math.random() * TWO_PI,
          });
        }
      }

      // --------------------------------------------------
      // AMBIENT PARTICLES
      // --------------------------------------------------

      const fieldCount = mobile
        ? CONFIG.fieldMobile
        : tablet
          ? CONFIG.fieldTablet
          : CONFIG.fieldDesktop;

      for (let i = 0; i < fieldCount; i++) {
        templates.push({
          nx: Math.random(),
          ny: Math.random(),
          radius: Math.random() > 0.7 ? 1.5 : Math.random() > 0.4 ? 1.1 : 0.8,
          colorIdx: Math.random() > 0.5 ? 3 : 4,
          isField: true,
          speed: 0.2 + Math.random() * 0.3,
          drift: 0.8 + Math.random(),
          phase: Math.random() * TWO_PI,
        });
      }

      templates.sort((a, b) => a.colorIdx - b.colorIdx);
    }

    // --------------------------------------------------
    // CANVAS SIZING
    // --------------------------------------------------

    function resizeCanvas() {
      const rect = container!.getBoundingClientRect();

      canvasW = Math.floor(rect.width);
      canvasH = Math.floor(rect.height);

      if (canvasW < 20 || canvasH < 20) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas!.width = Math.floor(canvasW * dpr);
      canvas!.height = Math.floor(canvasH * dpr);
      canvas!.style.width = `${canvasW}px`;
      canvas!.style.height = `${canvasH}px`;

      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    // --------------------------------------------------
    // PROJECT TEMPLATES ONTO THE CANVAS
    // --------------------------------------------------

    function projectParticles() {
      if (!templates.length || canvasW < 20 || canvasH < 20) return;

      const mobile = canvasW < 640;

      // Fit the figure to the hero height so the body fills down to the bottom
      const startY = Math.floor(canvasH * CONFIG.topPad);
      let drawH = (canvasH - startY) * CONFIG.fitHeight;
      let drawW = drawH * imageRatio;

      const maxW = canvasW * (mobile ? 0.98 : 0.94);
      if (drawW > maxW) {
        drawW = maxW;
        drawH = drawW / imageRatio;
      }

      const startX = Math.floor((canvasW - drawW) / 2);

      const spacing = (drawH / imageHeight) * sampleStep;
      const scale = Math.min(1.3, Math.max(0.5, canvasW / 1400));

      const centerX = canvasW / 2;
      const centerY = canvasH * 0.45;

      const fadeFrom = canvasH * CONFIG.bottomFadeStart;
      const fadeTo = canvasH * CONFIG.bottomFadeEnd;

      const list: Particle[] = [];
      bucketStart.fill(-1);
      bucketEnd.fill(0);

      for (let i = 0; i < templates.length; i++) {
        const t = templates[i];

        const homeX = t.isField ? t.nx * canvasW : startX + t.nx * drawW;
        const homeY = t.isField ? t.ny * canvasH : startY + t.ny * drawH;

        // Bottom fade: figure's own lower edge + bottom of the hero
        let fade = 1;
        if (!t.isField) {
          if (t.ny > 0.9) fade = Math.min(fade, Math.max(0, 1 - (t.ny - 0.9) / 0.1));
          if (homeY > fadeFrom) {
            fade = Math.min(fade, Math.max(0, (fadeTo - homeY) / (fadeTo - fadeFrom)));
          }
          if (fade < 0.12) continue;
          if (fade < 1 && Math.random() > Math.pow(fade, 0.5)) continue;
        }

        // Entrance start: anywhere on the page
        const originX = prefersReducedMotion
          ? homeX
          : -canvasW * 0.05 + Math.random() * canvasW * 1.1;
        const originY = prefersReducedMotion
          ? homeY
          : -canvasH * 0.05 + Math.random() * canvasH * 1.1;

        // Scroll dispersion
        const angle =
          Math.atan2(homeY - centerY, homeX - centerX) + (Math.random() - 0.5) * 1.4;
        const distance =
          (CONFIG.disperseMin +
            Math.pow(Math.random(), 0.8) * (CONFIG.disperseMax - CONFIG.disperseMin)) *
          scale;

        const dispX = Math.cos(angle) * distance;
        const dispY = Math.sin(angle) * distance - Math.random() * 120 * scale;

        const index = list.length;

        list.push({
          homeX,
          homeY,
          x: entryDone ? homeX : originX,
          y: entryDone ? homeY : originY,
          originX,
          originY,
          dispX,
          dispY,
          radius: t.isField ? t.radius : Math.max(0.5, t.radius * spacing * (0.55 + 0.45 * fade)),
          delay: prefersReducedMotion ? 0 : Math.random() * CONFIG.entryMaxDelay,
          speed: t.speed,
          drift: t.drift,
          phase: t.phase,
        });

        const c = t.colorIdx;
        if (bucketStart[c] === -1) bucketStart[c] = index;
        bucketEnd[c] = index + 1;
      }

      particles = list;
    }

    // --------------------------------------------------
    // RENDER LOOP
    // --------------------------------------------------

    function render(time: number) {
      if (destroyed) return;

      if (!visible || !tabVisible) {
        animationFrame = requestAnimationFrame(render);
        return;
      }

      const elapsed = (time - startTime) / 1000;
      const entryTotal = CONFIG.entryMaxDelay + CONFIG.entryDuration;
      const inEntry = !prefersReducedMotion && elapsed < entryTotal;

      if (!inEntry) entryDone = true;

      if (!revealCalled && elapsed >= entryTotal * 0.9) {
        revealCalled = true;
        callbackRef.current?.();
      }

      const scrollTarget = Math.min(
        1,
        Math.max(0, window.scrollY / (window.innerHeight * CONFIG.scrollRange))
      );
      scrollSmooth += (scrollTarget - scrollSmooth) * 0.12;
      const sp = scrollSmooth;

      const scrollFade = 1 - smoothstep(0.05, 0.95, sp);
      const entranceFade = inEntry ? Math.min(1, elapsed * 2.5) : 1;
      const globalFade = entranceFade * scrollFade;

      if (globalFade < 0.01 && entryDone) {
        if (!cleared) {
          ctx!.clearRect(0, 0, canvasW, canvasH);
          cleared = true;
        }
        animationFrame = requestAnimationFrame(render);
        return;
      }

      cleared = false;
      ctx!.clearRect(0, 0, canvasW, canvasH);

      const radiusSq = CONFIG.mouseRadius * CONFIG.mouseRadius;
      const mouseActive = mouse.active && sp < 0.3;
      const shrink = 1 - 0.55 * sp;

      for (let c = 0; c < BUCKETS; c++) {
        const from = bucketStart[c];
        const to = bucketEnd[c];
        if (from < 0 || to <= from) continue;

        ctx!.fillStyle = COLORS[c];
        ctx!.beginPath();

        for (let i = from; i < to; i++) {
          const p = particles[i];

          let targetX = p.homeX + p.dispX * sp;
          let targetY = p.homeY + p.dispY * sp;

          if (!prefersReducedMotion) {
            targetX += Math.sin(elapsed * p.speed + p.phase) * p.drift;
            targetY += Math.cos(elapsed * p.speed * 0.8 + p.phase) * p.drift;
          }

          let radiusScale = shrink;

          if (inEntry) {
            const progress = Math.min(
              1,
              Math.max(0, (elapsed - p.delay) / CONFIG.entryDuration)
            );
            const ease = 1 - Math.pow(1 - progress, 4);

            p.x = p.originX + (targetX - p.originX) * ease;
            p.y = p.originY + (targetY - p.originY) * ease;

            radiusScale *= 0.35 + 0.65 * ease;
          } else {
            if (mouseActive) {
              const dx = p.x - mouse.x;
              const dy = p.y - mouse.y;
              const distSq = dx * dx + dy * dy;

              if (distSq < radiusSq && distSq > 0.01) {
                const dist = Math.sqrt(distSq);
                const force = (1 - dist / CONFIG.mouseRadius) * CONFIG.mousePush;
                targetX += (dx / dist) * force;
                targetY += (dy / dist) * force;
              }
            }

            p.x += (targetX - p.x) * 0.14;
            p.y += (targetY - p.y) * 0.14;
          }

          const r = p.radius * radiusScale;
          if (r < 0.25) continue;

          ctx!.moveTo(p.x + r, p.y);
          ctx!.arc(p.x, p.y, r, 0, TWO_PI);
        }

        ctx!.globalAlpha = ALPHAS[c] * globalFade;
        ctx!.fill();
      }

      ctx!.globalAlpha = 1;
      animationFrame = requestAnimationFrame(render);
    }

    function startAnimation() {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(render);
    }

    // --------------------------------------------------
    // EVENTS
    // --------------------------------------------------

    function onMouseMove(e: MouseEvent) {
      const rect = container!.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;

      mouse.active = inside;
      mouse.x = inside ? x : -9999;
      mouse.y = inside ? y : -9999;
    }

    function onMouseLeave() {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    }

    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (destroyed) return;
        resizeCanvas();
        projectParticles();
      }, 120);
    }

    function onVisibilityChange() {
      tabVisible = !document.hidden;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );

    observer.observe(container);

    document.addEventListener("visibilitychange", onVisibilityChange);
    document.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      destroyed = true;

      cancelAnimationFrame(animationFrame);
      clearTimeout(resizeTimer);
      observer.disconnect();

      document.removeEventListener("visibilitychange", onVisibilityChange);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
    };
  }, [src]);

  // --------------------------------------------------
  // JSX
  // --------------------------------------------------

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full ${className}`}
      aria-label="Portrait made of animated grayscale particles"
      role="img"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />

      {imageError && (
        <div className="absolute inset-0 flex items-center justify-center text-xs text-gray-500 font-mono">
          Portrait image could not be loaded: {src}
        </div>
      )}
    </div>
  );
}