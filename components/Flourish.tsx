"use client";

import { useEffect, useRef } from "react";
import { FLOURISH_DOTS, FLOURISH_H, FLOURISH_W } from "@/data/flourishDots";

// Translucent cream dots (same cream as the logo) that ripple slowly outward.
const CREAM = "230, 229, 170";
const MAX_ALPHA = 0.85;

export default function Flourish() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let cssW = 0;
    let cssH = 0;
    let dpr = 1;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = window.devicePixelRatio || 1;
      cssW = r.width;
      cssH = r.height;
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
    };

    // The artwork is flipped top-to-bottom so its vine climbs the left edge
    // and its curls spread along the bottom of the page.
    const draw = (time: number) => {
      const t = time / 1000;
      const sx = cssW / FLOURISH_W;
      const sy = cssH / FLOURISH_H;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);
      // ripples travel out from the big curl (top-right of the source art)
      const ox = 430;
      const oy = 120;
      for (const [x, y] of FLOURISH_DOTS) {
        const d = Math.hypot(x - ox, y - oy);
        const wave = reduce ? 0.5 : 0.5 + 0.5 * Math.sin(d * 0.022 - t * 0.9);
        const a = MAX_ALPHA * (0.25 + 0.75 * wave);
        const r = 0.6 + 0.6 * wave;
        ctx.fillStyle = `rgba(${CREAM}, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x * sx, cssH - y * sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) raf = requestAnimationFrame(draw);
    });
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="flourish" aria-hidden="true" />;
}
