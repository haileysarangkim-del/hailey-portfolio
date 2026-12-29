"use client";

import { useEffect, useRef } from "react";
import { FLOURISH_DOTS, FLOURISH_H, FLOURISH_W } from "@/data/flourishDots";

// Translucent pastel dots (blue bottom-left, pink top-right) that ripple slowly outward.
const COLORS = { "bottom-left": "111, 160, 205", "top-right": "238, 143, 177" } as const;
const MAX_ALPHA = 0.9;

type Corner = "bottom-left" | "top-right";

export default function Flourish({ corner = "bottom-left" }: { corner?: Corner }) {
  const topRight = corner === "top-right";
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

    // bottom-left: the artwork is flipped top-to-bottom so its vine climbs the
    // left edge and its curls spread along the bottom of the page.
    // top-right: it is mirrored left-to-right, so the vine runs down the right
    // edge and the curls spread along the top.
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
        // a soft band of light travelling outward: dots inside the band glow
        // and swell a little, the rest fade back
        const base = reduce ? 0.5 : 0.5 + 0.5 * Math.sin(d * 0.016 - t * 1.1 + (topRight ? 2 : 0));
        const wave = base * base * base;
        const a = MAX_ALPHA * (0.12 + 0.88 * wave);
        const r = 0.9 + 0.6 * wave;
        ctx.fillStyle = `rgba(${COLORS[corner]}, ${a.toFixed(3)})`;
        ctx.beginPath();
        const px = topRight ? cssW - x * sx : x * sx;
        const py = topRight ? y * sy : cssH - y * sy;
        ctx.arc(px, py, r, 0, Math.PI * 2);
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
  }, [topRight, corner]);

  return <canvas ref={ref} className={`flourish flourish-${corner}`} aria-hidden="true" />;
}
