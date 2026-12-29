"use client";

import { useEffect, useRef } from "react";

/**
 * Soft coloured blobs behind the whole site. They don't move on a timer:
 * they drift as the page scrolls. The scroll position is eased (--s) so the
 * movement glides, and each blob follows its own looping path in the CSS.
 */
export default function BackgroundBlobs() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current = window.scrollY;
    let frame = 0;

    const write = () => el.style.setProperty("--s", current.toFixed(1));

    const tick = () => {
      const target = window.scrollY;
      current += (target - current) * 0.08;
      if (Math.abs(target - current) < 0.3) current = target;
      write();
      frame = current === target ? 0 : requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (reduce.matches || frame) return;
      frame = requestAnimationFrame(tick);
    };

    write();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="bg-blobs" ref={root} aria-hidden="true">
      <span className="blob blob-1" />
      <span className="blob blob-2" />
      <span className="blob blob-3" />
      <span className="blob blob-4" />
      <span className="blob blob-5" />
    </div>
  );
}
