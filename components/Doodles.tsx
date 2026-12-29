import type { CSSProperties, ReactNode } from "react";

// Little hand-drawn pastel doodles (stars, swirls, buttons...) that float
// gently around the landing page. Purely decorative.
const PINK = "var(--pastel-pink)";
const BLUE = "var(--pastel-blue)";
const MINT = "var(--pastel-mint)";
const BUTTER = "var(--pastel-butter)";
const LAVENDER = "var(--pastel-lavender)";

type Kind = "sparkle" | "star" | "swirl" | "ring" | "asterisk" | "heart" | "button" | "dot";

const shapes: Record<Kind, (c: string) => ReactNode> = {
  sparkle: (c) => (
    <path
      d="M50 6 C53 34 66 47 94 50 C66 53 53 66 50 94 C47 66 34 53 6 50 C34 47 47 34 50 6Z"
      fill={c}
    />
  ),
  star: (c) => (
    <path
      d="M50 9 L61 38 L92 40 L67 59 L76 90 L50 72 L24 90 L33 59 L8 40 L39 38 Z"
      fill="none"
      stroke={c}
      strokeWidth="4.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  ),
  swirl: (c) => (
    <path
      d="M52 50 C52 46 57 45 59 49 C62 55 55 61 48 58 C39 54 38 42 45 36 C54 29 68 33 71 44 C75 58 66 70 53 72"
      fill="none"
      stroke={c}
      strokeWidth="4.5"
      strokeLinecap="round"
    />
  ),
  ring: (c) => (
    <g fill="none" stroke={c} strokeWidth="3.6">
      <circle cx="50" cy="50" r="38" />
      <circle cx="50" cy="50" r="25" />
      <circle cx="50" cy="50" r="12" />
    </g>
  ),
  asterisk: (c) => (
    <g stroke={c} strokeWidth="5" strokeLinecap="round">
      <path d="M50 12 V88" />
      <path d="M17 31 L83 69" />
      <path d="M83 31 L17 69" />
    </g>
  ),
  heart: (c) => (
    <path
      d="M50 84 C20 62 12 42 28 29 C40 21 50 31 50 39 C50 31 60 21 72 29 C88 42 80 62 50 84Z"
      fill={c}
    />
  ),
  button: (c) => (
    <g fill="none" stroke={c} strokeWidth="4">
      <circle cx="50" cy="50" r="40" />
      <circle cx="50" cy="50" r="31" />
      <circle cx="42" cy="42" r="3.5" fill={c} />
      <circle cx="58" cy="42" r="3.5" fill={c} />
      <circle cx="42" cy="58" r="3.5" fill={c} />
      <circle cx="58" cy="58" r="3.5" fill={c} />
    </g>
  ),
  dot: (c) => <circle cx="50" cy="50" r="30" fill={c} />,
};

// left / top are % of the landing section; size in px; rot in degrees
const doodles: { kind: Kind; color: string; left: number; top: number; size: number; rot: number; delay: number }[] = [
  { kind: "sparkle", color: BUTTER, left: 19, top: 14, size: 46, rot: 0, delay: 0 },
  { kind: "swirl", color: BLUE, left: 30, top: 24, size: 56, rot: -20, delay: 1.5 },
  { kind: "star", color: LAVENDER, left: 47, top: 9, size: 40, rot: 14, delay: 3 },
  { kind: "dot", color: PINK, left: 57, top: 20, size: 22, rot: 0, delay: 2 },
  { kind: "asterisk", color: BLUE, left: 21, top: 50, size: 30, rot: 10, delay: 4 },
  { kind: "button", color: MINT, left: 27, top: 66, size: 44, rot: 15, delay: 1 },
  { kind: "heart", color: PINK, left: 50, top: 76, size: 34, rot: -10, delay: 2.5 },
  { kind: "sparkle", color: LAVENDER, left: 62, top: 66, size: 30, rot: 0, delay: 0.5 },
  { kind: "ring", color: MINT, left: 72, top: 78, size: 50, rot: 0, delay: 3.5 },
  { kind: "star", color: BUTTER, left: 76, top: 47, size: 36, rot: -12, delay: 1.2 },
  { kind: "swirl", color: PINK, left: 68, top: 30, size: 44, rot: 160, delay: 2.2 },
  { kind: "dot", color: BLUE, left: 41, top: 88, size: 18, rot: 0, delay: 4.2 },
  { kind: "asterisk", color: PINK, left: 86, top: 88, size: 28, rot: 20, delay: 0.8 },
];

export default function Doodles() {
  return (
    <div aria-hidden="true">
      {doodles.map((d, i) => (
        <svg
          key={i}
          className="doodle"
          viewBox="0 0 100 100"
          width={d.size}
          height={d.size}
          style={
            {
              left: `${d.left}%`,
              top: `${d.top}%`,
              "--rot": `${d.rot}deg`,
              animationDelay: `-${d.delay}s`,
            } as CSSProperties
          }
        >
          {shapes[d.kind](d.color)}
        </svg>
      ))}
    </div>
  );
}
