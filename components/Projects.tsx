"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { Container } from "react-bootstrap";
import Marquee from "@/components/Marquee";
import { projects } from "@/data/portfolio";

const SLIDE_MS = 800; // record slides onto the platter
const SPIN_MS = 2000; // record spins before the page loads

type Phase = "idle" | "loading" | "spinning";

export default function Projects() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("idle");
  const [slug, setSlug] = useState<string | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  const chosen = projects.find((p) => p.slug === slug) ?? null;

  const play = (e: MouseEvent<HTMLAnchorElement>, target: string) => {
    // let ctrl/cmd/middle-click open a new tab as usual
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (phase !== "idle") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSlug(target);
    setPhase("loading");
    const slide = reduced ? 0 : SLIDE_MS;
    const spin = reduced ? 300 : SPIN_MS;
    timers.current.push(
      window.setTimeout(() => setPhase("spinning"), slide),
      window.setTimeout(() => router.push(`/projects/${target}`), slide + spin),
    );
  };

  return (
    <section id="projects" className="section projects">
      <h2 className="visually-hidden">My work</h2>
      <Marquee text="my work" />
      <Container>
        <div className={`deck deck-${phase}`}>
          {/* record player */}
          <div className="turntable" aria-hidden="true">
            <div className="tt-panel">
              <div className="tt-speaker" />
              <div className="tt-lamp" />
              <div className="platter">
                <div className="slipmat" />
                {chosen && (
                  <div className={`vinyl vinyl-${phase}`}>
                    <div
                      className="vinyl-label"
                      style={{ backgroundImage: `url(${chosen.image})` }}
                    />
                  </div>
                )}
              </div>
              <div className="tonearm">
                <span className="tonearm-base" />
                <span className="tonearm-rod" />
                <span className="tonearm-head" />
              </div>
              <div className="tt-buttons">
                <span />
                <span className="on" />
              </div>
            </div>
            <p className="tt-status">
              {phase === "idle" ? "pick a record" : "now playing"}
              {chosen && phase !== "idle" ? `: ${chosen.title.toLowerCase()}` : ""}
            </p>
          </div>

          {/* wall of records */}
          <div className="wall">
            <div className="wall-grid">
              {projects.map((p) => (
                <Link
                  key={p.slug}
                  href={`/projects/${p.slug}`}
                  className={`sleeve${slug === p.slug ? " pulled" : ""}`}
                  aria-label={`Play ${p.title}`}
                  onClick={(e) => play(e, p.slug)}
                >
                  <span className="sleeve-art">
                    <span className="sleeve-disc" aria-hidden="true" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt="" className="sleeve-photo" />
                  </span>
                  <span className="sleeve-name">{p.title}</span>
                  <span className="sleeve-tags">{p.tags.join(" · ")}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
