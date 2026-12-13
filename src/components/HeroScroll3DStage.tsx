import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import { useLenis } from "lenis/react";
import { EcosystemCategory } from "../types/product";

interface HeroScroll3DStageProps {
  onJumpToEcosystem: (tab?: EcosystemCategory) => void;
  onJumpToSafety: () => void;
}

// Skip frames 000-013 where the source video fades in from a letterbox matte
const START_FRAME = 14;
const END_FRAME = 479;
const TOTAL_FRAMES = END_FRAME - START_FRAME + 1; // 466 frames
const FRAME_SPAN = TOTAL_FRAMES - 1;
const CONCURRENT_LOADS = 6;

const CHAPTERS = [
  { id: 0, label: "Tumbler", p: 0.0 },
  { id: 1, label: "Detail Tumbler", p: 0.26 },
  { id: 2, label: "Transisi", p: 0.49 },
  { id: 3, label: "Wadah Makanan", p: 0.71 },
  { id: 4, label: "Koleksi Lengkap", p: 0.90 }
];

function frameUrl(sequenceIndex: number): string {
  const fileNum = START_FRAME + sequenceIndex;
  return `${import.meta.env.BASE_URL}hero-frames/frame_${String(fileNum).padStart(3, "0")}.webp`;
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function bandEnvelope(
  p: number,
  start: number,
  peakIn: number,
  peakOut: number,
  end: number
) {
  if (p <= start || p >= end) return 0;
  if (p < peakIn) return smoothstep(start, peakIn, p);
  if (p > peakOut) return 1 - smoothstep(peakOut, end, p);
  return 1;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

// Compute horizontal product center in source frame [0..1] for narrow viewports
function getFocalX(p: number): number {
  if (p < 0.16) return lerp(0.5, 0.72, smoothstep(0.08, 0.16, p));
  if (p < 0.34) return 0.72;
  if (p < 0.44) return lerp(0.72, 0.5, smoothstep(0.34, 0.44, p));
  if (p < 0.57) return 0.5;
  if (p < 0.67) return lerp(0.5, 0.3, smoothstep(0.57, 0.67, p));
  return 0.3;
}

// Progressive coarse-to-fine load order so scrubbing works across 0..100% almost immediately
function buildProgressiveOrder(total: number): number[] {
  const seen = new Set<number>([0]);
  const order: number[] = [];
  for (const stride of [16, 8, 4, 2, 1]) {
    for (let i = 0; i < total; i += stride) {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    }
  }
  return order;
}

export const HeroScroll3DStage: React.FC<HeroScroll3DStageProps> = ({
  onJumpToEcosystem,
  onJumpToSafety
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const lenisActiveRef = useRef(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const framesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );
  const lastDrawnPosRef = useRef<number>(-1);
  const lastLoadedARef = useRef<number>(-1);
  const lastHadBRef = useRef<boolean>(false);
  const lastDrawnPointerRef = useRef({ x: 0, y: 0 });

  const [uiProgress, setUiProgress] = useState(0);

  const lenis = useLenis((l) => {
    lenisActiveRef.current = true;
    const el = trackRef.current;
    if (!el) return;
    const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    targetProgressRef.current = clamp01(
      (l.animatedScroll - el.offsetTop) / totalScrollable
    );
  });

  const findNearestLoadedFrame = useCallback((targetIdx: number): number => {
    const frames = framesRef.current;
    if (frames[targetIdx]) return targetIdx;
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      const right = targetIdx + offset;
      if (right < TOTAL_FRAMES && frames[right]) return right;
      const left = targetIdx - offset;
      if (left >= 0 && frames[left]) return left;
    }
    return -1;
  }, []);

  const drawCanvasFrame = useCallback(
    (progress: number, forceRedraw = false) => {
      const canvas = canvasRef.current;
      const stage = stageRef.current;
      if (!canvas || !stage) return;

      const cw = stage.clientWidth || window.innerWidth;
      const ch = stage.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pw = Math.max(1, Math.round(cw * dpr));
      const ph = Math.max(1, Math.round(ch * dpr));

      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
        forceRedraw = true;
      }

      const exactPos = clamp01(progress) * FRAME_SPAN;
      const idxA = Math.floor(exactPos);
      const idxB = Math.min(FRAME_SPAN, idxA + 1);
      const frac = exactPos - idxA;

      const loadedA = findNearestLoadedFrame(idxA);
      if (loadedA < 0) return;
      const imgA = framesRef.current[loadedA];
      if (!imgA) return;

      const rawImgB =
        loadedA === idxA && idxB !== idxA && frac > 0.015 && frac < 0.985
          ? framesRef.current[idxB]
          : null;

      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      const pointerMoved =
        Math.abs(px - lastDrawnPointerRef.current.x) > 0.002 ||
        Math.abs(py - lastDrawnPointerRef.current.y) > 0.002;
      const hasB = Boolean(rawImgB);
      if (
        !forceRedraw &&
        !pointerMoved &&
        loadedA === lastLoadedARef.current &&
        hasB === lastHadBRef.current &&
        Math.abs(exactPos - lastDrawnPosRef.current) < 0.008
      ) {
        return;
      }
      lastDrawnPosRef.current = exactPos;
      lastLoadedARef.current = loadedA;
      lastHadBRef.current = hasB;
      lastDrawnPointerRef.current = { x: px, y: py };

      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.fillStyle = "#020e0b";
      ctx.fillRect(0, 0, cw, ch);

      const srcW = imgA.naturalWidth || 1280;
      const srcH = imgA.naturalHeight || 720;
      const srcAspect = srcW / srcH;
      const dstAspect = cw / ch;

      let drawX = 0;
      let drawY = 0;
      let drawW = cw;
      let drawH = ch;

      if (dstAspect >= 1.2 && dstAspect <= 2.15) {
        const bleed = 1.02;
        drawW = cw * bleed;
        drawH = drawW / srcAspect;
        if (drawH < ch * bleed) {
          drawH = ch * bleed;
          drawW = drawH * srcAspect;
        }
        const overflowX = Math.max(0, drawW - cw);
        const overflowY = Math.max(0, drawH - ch);
        const focusX = getFocalX(progress);
        drawX = -overflowX * focusX - px * 6;
        drawY = -overflowY * 0.32 - py * 4;
      } else if (dstAspect > 2.15) {
        drawH = ch * 1.02;
        drawW = drawH * srcAspect;
        drawX = (cw - drawW) * 0.5 - px * 6;
        drawY = (ch - drawH) * 0.5 - py * 3;
      } else {
        const zoomWidth = cw * 1.18;
        drawW = Math.max(cw, zoomWidth);
        drawH = drawW / srcAspect;
        const overflowX = Math.max(0, drawW - cw);
        const focusX = getFocalX(progress);
        drawX = -overflowX * focusX;
        drawY = Math.max(16, (ch - drawH) * 0.48);
      }

      // Draw base frame and sub-frame cross-dissolve blend for smooth 60fps deceleration
      ctx.globalAlpha = 1;
      ctx.drawImage(imgA, drawX, drawY, drawW, drawH);

      if (rawImgB) {
        ctx.globalAlpha = frac;
        ctx.drawImage(rawImgB, drawX, drawY, drawW, drawH);
        ctx.globalAlpha = 1;
      }

      if (dstAspect > 2.15) {
        const feather = Math.max(48, drawW * 0.12);
        const leftFade = ctx.createLinearGradient(drawX, 0, drawX + feather, 0);
        leftFade.addColorStop(0, "rgba(2, 14, 11, 1)");
        leftFade.addColorStop(1, "rgba(2, 14, 11, 0)");
        ctx.fillStyle = leftFade;
        ctx.fillRect(drawX - 2, 0, feather + 4, ch);

        const rightEdge = drawX + drawW;
        const rightFade = ctx.createLinearGradient(
          rightEdge - feather,
          0,
          rightEdge,
          0
        );
        rightFade.addColorStop(0, "rgba(2, 14, 11, 0)");
        rightFade.addColorStop(1, "rgba(2, 14, 11, 1)");
        ctx.fillStyle = rightFade;
        ctx.fillRect(rightEdge - feather, 0, feather + 2, ch);
      } else if (dstAspect < 1.2) {
        const topFade = ctx.createLinearGradient(0, drawY, 0, drawY + drawH * 0.14);
        topFade.addColorStop(0, "rgba(2, 14, 11, 1)");
        topFade.addColorStop(1, "rgba(2, 14, 11, 0)");
        ctx.fillStyle = topFade;
        ctx.fillRect(0, drawY - 2, cw, drawH * 0.14 + 4);

        const botY = drawY + drawH;
        const botFade = ctx.createLinearGradient(0, botY - drawH * 0.18, 0, botY);
        botFade.addColorStop(0, "rgba(2, 14, 11, 0)");
        botFade.addColorStop(1, "rgba(2, 14, 11, 1)");
        ctx.fillStyle = botFade;
        ctx.fillRect(0, botY - drawH * 0.18, cw, drawH * 0.18 + 2);
      }

      ctx.restore();
    },
    [findNearestLoadedFrame]
  );

  // Fallback scroll listener (skipped once Lenis drives floating-point scroll)
  useEffect(() => {
    const updateScrollProgress = () => {
      if (lenisActiveRef.current) return;
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      targetProgressRef.current = clamp01(-rect.top / totalScrollable);
    };

    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, []);

  // Progressive WebP frame preloader (StrictMode-safe with effect-local inFlight set)
  useEffect(() => {
    let cancelled = false;
    const inFlight = new Set<number>();

    const loadSingleFrame = (idx: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }
        if (framesRef.current[idx]) {
          if (idx === 0) {
            drawCanvasFrame(smoothProgressRef.current, true);
          }
          resolve();
          return;
        }
        if (inFlight.has(idx)) {
          resolve();
          return;
        }
        inFlight.add(idx);

        const img = new Image();
        img.decoding = "async";
        if (idx === 0) {
          img.fetchPriority = "high";
        }

        let settled = false;
        const commit = () => {
          if (settled) return;
          settled = true;
          inFlight.delete(idx);
          if (cancelled) {
            resolve();
            return;
          }
          framesRef.current[idx] = img;
          const curIdx = Math.round(
            clamp01(smoothProgressRef.current) * FRAME_SPAN
          );
          if (idx === 0 || Math.abs(idx - curIdx) <= 10) {
            drawCanvasFrame(smoothProgressRef.current, true);
          }
          resolve();
        };

        img.onload = () => {
          if (typeof img.decode === "function") {
            img.decode().then(commit).catch(commit);
          } else {
            commit();
          }
        };
        img.onerror = () => {
          inFlight.delete(idx);
          resolve();
        };
        img.src = frameUrl(idx);

        if (img.complete && img.naturalWidth > 0) {
          commit();
        }
      });

    const queue = buildProgressiveOrder(TOTAL_FRAMES);
    let cursor = 0;

    const pickNextIndex = (): number | null => {
      const center = Math.round(clamp01(targetProgressRef.current) * FRAME_SPAN);
      for (let d = 0; d <= 12; d++) {
        for (const cand of d === 0 ? [center] : [center + d, center - d]) {
          if (
            cand >= 0 &&
            cand < TOTAL_FRAMES &&
            !framesRef.current[cand] &&
            !inFlight.has(cand)
          ) {
            return cand;
          }
        }
      }
      while (cursor < queue.length) {
        const nextIdx = queue[cursor++];
        if (!framesRef.current[nextIdx] && !inFlight.has(nextIdx)) {
          return nextIdx;
        }
      }
      return null;
    };

    const runWorkers = async () => {
      const worker = async () => {
        while (!cancelled) {
          const nextIdx = pickNextIndex();
          if (nextIdx === null) break;
          await loadSingleFrame(nextIdx);
        }
      };
      await Promise.all(
        Array.from({ length: CONCURRENT_LOADS }, () => worker())
      );
    };

    loadSingleFrame(0).then(() => {
      if (!cancelled) void runWorkers();
    });

    return () => {
      cancelled = true;
    };
  }, [drawCanvasFrame]);

  // 60fps requestAnimationFrame loop + resize + subtle pointer parallax
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      pointerRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1
      };
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const handleResize = () => {
      drawCanvasFrame(smoothProgressRef.current, true);
    };
    window.addEventListener("resize", handleResize, { passive: true });
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && stageRef.current) {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(stageRef.current);
    }

    let rafId = 0;
    let lastTime = performance.now();
    let lastUiSync = 0;
    let lastRenderedProgress = -1;
    let lastUiProgress = -1;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Frame-rate-independent exponential smoothing that settles smoothly to a stop
      const lambda = prefersReducedMotion ? 1000 : lenisActiveRef.current ? 18 : 10;
      const alpha = prefersReducedMotion ? 1 : 1 - Math.exp(-lambda * dt);
      const diff = targetProgressRef.current - smoothProgressRef.current;

      if (Math.abs(diff) < 0.00001) {
        smoothProgressRef.current = targetProgressRef.current;
      } else {
        smoothProgressRef.current += diff * alpha;
      }

      const p = smoothProgressRef.current;
      const progressChanged = Math.abs(p - lastRenderedProgress) > 0.000015;
      if (progressChanged || !prefersReducedMotion) {
        drawCanvasFrame(p, progressChanged);
        if (progressChanged) lastRenderedProgress = p;
      }

      if (Math.abs(p - lastUiProgress) > 0.0002 && now - lastUiSync > 16) {
        lastUiProgress = p;
        setUiProgress(p);
        lastUiSync = now;
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      resizeObserver?.disconnect();
    };
  }, [drawCanvasFrame]);

  const scrollToChapter = (chapterProgress: number) => {
    const el = trackRef.current;
    if (!el) return;
    const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const top = el.offsetTop + totalScrollable * chapterProgress;
    if (lenis) {
      lenis.scrollTo(top, { duration: 1.45 });
    } else {
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  // Opacity envelopes aligned with the Google Flow video choreography
  const introOpacity = 1 - smoothstep(0.08, 0.15, uiProgress);
  const bottleInfoOpacity = bandEnvelope(uiProgress, 0.16, 0.21, 0.32, 0.37);
  const foodInfoOpacity = bandEnvelope(uiProgress, 0.61, 0.66, 0.83, 0.88);
  const finaleOpacity = smoothstep(0.86, 0.92, uiProgress);

  const activeChapter =
    uiProgress < 0.16
      ? 0
      : uiProgress < 0.38
      ? 1
      : uiProgress < 0.60
      ? 2
      : uiProgress < 0.86
      ? 3
      : 4;

  return (
    <section
      ref={trackRef}
      aria-label="Sorotan Produk Utama Tupperware"
      className="relative h-[440vh] bg-[#020e0b] text-canvas"
    >
      {/* Sticky Full-Viewport Product Stage */}
      <div
        ref={stageRef}
        className="sticky top-16 sm:top-[72px] h-[calc(100vh-4rem)] sm:h-[calc(100vh-72px)] w-full overflow-hidden bg-[#020e0b]"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full"
        />

        {/* Soft vignette for clean typography legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 58%, rgba(2, 14, 11, 0.5) 100%)"
          }}
        />

        {/* Quiet Top-Right Skip Link */}
        <button
          type="button"
          onClick={onJumpToSafety}
          className="absolute top-4 sm:top-14 right-5 z-30 inline-flex items-center gap-1 text-xs font-medium text-white/60 hover:text-white transition-colors"
        >
          <span>Lewati ke Katalog</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </button>

        {/* Minimal Right-Edge Progress Indicator */}
        <nav
          aria-label="Navigasi adegan produk"
          className="hidden md:flex flex-col items-center gap-2.5 absolute right-6 top-1/2 -translate-y-1/2 z-30"
        >
          {CHAPTERS.map((ch) => {
            const isActive = activeChapter === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                aria-label={ch.label}
                onClick={() => scrollToChapter(ch.p)}
                className="p-1 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-full"
              >
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    isActive
                      ? "w-1.5 h-5 bg-white"
                      : "w-1.5 h-1.5 bg-white/30 group-hover:bg-white/75"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* ============================================================== */}
        {/* BEAT 0 — HERO OPENING (CENTER TUMBLER)                         */}
        {/* ============================================================== */}
        <div
          style={{
            opacity: introOpacity,
            pointerEvents: introOpacity > 0.25 ? "auto" : "none",
            transform: `translateY(${(1 - introOpacity) * -20}px)`
          }}
          className="absolute inset-0 z-20 max-w-7xl mx-auto px-4 sm:px-6 flex flex-col justify-between pt-14 pb-16 sm:pt-14 sm:pb-12 pointer-events-none"
        >
          <div className="w-full max-w-md lg:max-w-[38%] space-y-3 pointer-events-auto">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-canvas/65">
              Tupperware Indonesia
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.06] tracking-tight text-white [text-wrap:balance]">
              Tumbler &amp; Wadah Makan Tahan Lama.
            </h1>
            <p className="text-sm sm:text-base text-canvas/80 max-w-sm leading-relaxed [text-wrap:pretty]">
              Insulasi dingin 18 jam dan wadah kedap udara—bebas pilih warna,
              aksesori, hingga ukiran nama mulai{" "}
              <span className="font-mono tabular-nums text-white">
                Rp220.000
              </span>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pointer-events-auto">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/customize"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-terracotta text-white font-semibold text-xs sm:text-sm hover:bg-terracotta-dark active:scale-[0.98] transition-all"
              >
                Kustomisasi Sekarang
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => onJumpToEcosystem("core")}
                className="inline-flex items-center px-5 py-3 rounded-full border border-white/25 text-white font-medium text-xs sm:text-sm hover:bg-white/10 active:scale-[0.98] transition-all"
              >
                Lihat Produk
              </button>
            </div>

            <button
              type="button"
              onClick={() => scrollToChapter(0.26)}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs text-white/60 hover:text-white transition-colors sm:mr-44 lg:mr-48"
            >
              <span>Gulir untuk detail</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* ============================================================== */}
        {/* BEAT 1 — TUMBLER ON RIGHT, CLEAN SPECS ON LEFT                 */}
        {/* ============================================================== */}
        <div
          style={{
            opacity: bottleInfoOpacity
          }}
          className="absolute inset-y-0 left-0 w-full lg:w-[56%] z-10 pointer-events-none bg-gradient-to-t lg:bg-gradient-to-r from-[#020e0b]/90 via-[#020e0b]/60 to-transparent"
        />
        <div
          style={{
            opacity: bottleInfoOpacity,
            pointerEvents: bottleInfoOpacity > 0.25 ? "auto" : "none",
            transform: `translateX(${(1 - bottleInfoOpacity) * -28}px)`
          }}
          className="absolute inset-0 z-20 max-w-7xl mx-auto px-4 sm:px-8 flex items-end lg:items-center pb-10 lg:pb-0 pointer-events-none"
        >
          <div className="w-full lg:w-[40%] space-y-5 bg-gradient-to-t from-[#020e0b] via-[#020e0b]/90 to-transparent lg:bg-none pt-10 lg:pt-0 pointer-events-auto">
            <div className="space-y-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-canvas/60">
                AeroSip Travel Tumbler
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight [text-wrap:balance]">
                Dingin 18 jam, siap dibawa ke mana saja.
              </h2>
              <p className="text-sm text-canvas/75 leading-relaxed max-w-sm">
                Bodi stainless steel SUS 304 dengan gagang nyaman, sedotan guna
                ulang, dan ukuran yang pas di cup-holder mobil.
              </p>
            </div>

            <dl className="divide-y divide-white/15 border-y border-white/15 text-xs sm:text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-canvas/60">Ketahanan suhu</dt>
                <dd className="text-white font-medium text-right">
                  Dingin 18 jam · Panas 10 jam
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-canvas/60">Material</dt>
                <dd className="text-white font-medium text-right">
                  SUS 304 &amp; Tutup Bebas BPA
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-canvas/60">Harga mulai</dt>
                <dd className="text-white font-mono tabular-nums font-medium text-right">
                  Rp220.000
                </dd>
              </div>
            </dl>

            <div className="flex items-center gap-4 pt-1">
              <Link
                to="/customize"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-forest font-semibold text-xs sm:text-sm hover:bg-canvas active:scale-[0.98] transition-all"
              >
                Kustomisasi Tumbler
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => scrollToChapter(0.71)}
                className="text-xs font-medium text-white/70 hover:text-white transition-colors"
              >
                Lihat wadah makan →
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* BEAT 3 — FOOD STORAGE ON LEFT, CLEAN SPECS ON RIGHT            */}
        {/* ============================================================== */}
        <div
          style={{
            opacity: foodInfoOpacity,
            pointerEvents: "none"
          }}
          className="absolute inset-y-0 right-0 w-full lg:w-[56%] z-10 pointer-events-none bg-gradient-to-t lg:bg-gradient-to-l from-[#020e0b]/85 via-[#020e0b]/50 to-transparent"
        />
        <div
          style={{
            opacity: foodInfoOpacity,
            pointerEvents: foodInfoOpacity > 0.25 ? "auto" : "none",
            transform: `translateX(${(1 - foodInfoOpacity) * 28}px)`
          }}
          className="absolute inset-0 z-20 max-w-7xl mx-auto px-4 sm:px-8 flex items-end lg:items-center justify-end pb-10 lg:pb-0 pointer-events-none"
        >
          <div className="w-full lg:w-[40%] space-y-5 bg-gradient-to-t from-[#020e0b] via-[#020e0b]/90 to-transparent lg:bg-none pt-10 lg:pt-0 pointer-events-auto">
            <div className="space-y-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-canvas/60">
                CrispLock® Food Storage
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight [text-wrap:balance]">
                Kesegaran buah &amp; bekal terkunci rapi.
              </h2>
              <p className="text-sm text-canvas/75 leading-relaxed max-w-sm">
                Wadah bening dengan tutup kedap udara yang menjaga makanan tetap
                renyah di kulkas maupun tas tanpa menyerap bau.
              </p>
            </div>

            <dl className="divide-y divide-white/15 border-y border-white/15 text-xs sm:text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-canvas/60">Rentang suhu</dt>
                <dd className="text-white font-mono tabular-nums font-medium text-right">
                  -20°C hingga 90°C
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-canvas/60">Segel</dt>
                <dd className="text-white font-medium text-right">
                  Gasket silikon lepas-pasang
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-canvas/60">Harga mulai</dt>
                <dd className="text-white font-mono tabular-nums font-medium text-right">
                  Rp275.000
                </dd>
              </div>
            </dl>

            <div className="flex items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onJumpToEcosystem("core")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-forest font-semibold text-xs sm:text-sm hover:bg-canvas active:scale-[0.98] transition-all"
              >
                Lihat Koleksi Wadah
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/customize"
                className="text-xs font-medium text-white/70 hover:text-white transition-colors"
              >
                Kustomisasi Bento →
              </Link>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* BEAT 4 — FRUIT TORNADO FINALE (QUIET CLOSE ON RIGHT)           */}
        {/* ============================================================== */}
        <div
          style={{
            opacity: finaleOpacity,
            pointerEvents: finaleOpacity > 0.35 ? "auto" : "none",
            transform: `translateY(${(1 - finaleOpacity) * 18}px)`
          }}
          className="absolute inset-0 z-20 max-w-7xl mx-auto px-4 sm:px-8 flex items-end lg:items-center justify-end pb-28 sm:pb-32 lg:pb-0 pointer-events-none"
        >
          <div className="w-full lg:w-[40%] space-y-4 bg-gradient-to-t from-[#020e0b] via-[#020e0b]/90 to-transparent lg:bg-none pt-10 lg:pt-0 pointer-events-auto">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight [text-wrap:balance]">
              Dibuat untuk dipakai bertahun-tahun.
            </h2>
            <p className="text-sm text-canvas/75 leading-relaxed max-w-sm">
              Setiap produk terjamin aman untuk makanan dan dilengkapi suku
              cadang tutup maupun karet seal resmi.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={onJumpToSafety}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-terracotta text-white font-semibold text-xs sm:text-sm hover:bg-terracotta-dark active:scale-[0.98] transition-all"
              >
                Belanja Katalog
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Soft multi-stop bottom dissolve bridging the dark hero track into #FAF8F4 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-32 sm:h-44 lg:h-56"
        style={{
          background:
            "linear-gradient(to bottom, rgba(250, 248, 244, 0) 0%, rgba(250, 248, 244, 0.03) 14%, rgba(250, 248, 244, 0.11) 28%, rgba(250, 248, 244, 0.25) 42%, rgba(250, 248, 244, 0.46) 56%, rgba(250, 248, 244, 0.69) 70%, rgba(250, 248, 244, 0.88) 84%, rgba(250, 248, 244, 0.97) 94%, #FAF8F4 100%)"
        }}
      />
    </section>
  );
};
