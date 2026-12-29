"use client";

import { useEffect, useRef } from "react";

// A swirl of translucent cream dots (same look as the corner flourishes) that
// fades in behind a nav word on hover and ripples while it is there.
const CREAM = "230, 229, 170";
const SPACING = 4.5; // px between dots along the curve

// two interlocking figure-eights, tilted either way, traced as dots
function swirlPoints(w: number, h: number) {
  const pts: { x: number; y: number; s: number }[] = [];
  const a = w / 2 - 2;
  const yScale = (h * 0.48) / 0.3536;
  for (const tilt of [-0.13, 0.13]) {
    const raw: [number, number][] = [];
    for (let i = 0; i <= 720; i++) {
      const t = (i / 720) * Math.PI * 2;
      const k = 1 + Math.sin(t) ** 2;
      const x = (a * Math.cos(t)) / k;
      const y = (yScale * Math.sin(t) * Math.cos(t)) / k;
      raw.push([
        w / 2 + x * Math.cos(tilt) - y * Math.sin(tilt),
        h / 2 + x * Math.sin(tilt) + y * Math.cos(tilt),
      ]);
    }
    let carry = 0;
    let travelled = 0;
    for (let i = 1; i < raw.length; i++) {
      const seg = Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]);
      carry += seg;
      travelled += seg;
      if (carry >= SPACING) {
        carry = 0;
        pts.push({ x: raw[i][0], y: raw[i][1], s: travelled });
      }
    }
  }
  return pts;
}

export default function NavSwirl() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let stopTimer: number | undefined;
    let pts: ReturnType<typeof swirlPoints> = [];
    let w = 0;
    let h = 0;
    let dpr = 1;
    let t0 = 0;

    const setup = () => {
      const r = canvas.getBoundingClientRect();
      dpr = window.devicePixelRatio || 1;
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      pts = swirlPoints(w, h);
    };

    const draw = (time: number) => {
      const t = (time - t0) / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        const base = reduce ? 0.5 : 0.5 + 0.5 * Math.sin(p.s * 0.03 - t * 3);
        const wave = base * base;
        ctx.fillStyle = `rgba(${CREAM}, ${(0.4 + 0.6 * wave).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.1 + 0.5 * wave, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      window.clearTimeout(stopTimer);
      cancelAnimationFrame(raf);
      setup();
      t0 = performance.now();
      raf = requestAnimationFrame(draw);
    };
    // keep drawing until the fade-out has finished
    const stop = () => {
      window.clearTimeout(stopTimer);
      stopTimer = window.setTimeout(() => cancelAnimationFrame(raf), 450);
    };

    host.addEventListener("mouseenter", start);
    host.addEventListener("mouseleave", stop);
    host.addEventListener("focus", start);
    host.addEventListener("blur", stop);
    return () => {
      window.clearTimeout(stopTimer);
      cancelAnimationFrame(raf);
      host.removeEventListener("mouseenter", start);
      host.removeEventListener("mouseleave", stop);
      host.removeEventListener("focus", start);
      host.removeEventListener("blur", stop);
    };
  }, []);

  return <canvas ref={ref} className="nav-swirl" aria-hidden="true" />;
}
