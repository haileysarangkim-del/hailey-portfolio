const STAR5 = "0,-10 2.9,-3.4 9.5,-3.1 4.5,1.4 6,8.1 0,4.6 -6,8.1 -4.5,1.4 -9.5,-3.1 -2.9,-3.4";

/**
 * Hand-drawn style scrollwork frame that sits behind the hero.
 * One quarter is drawn, then mirrored four ways.
 */
export default function HeroFlourish() {
  return (
    <svg
      viewBox="0 0 1000 700"
      className="hero-flourish"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <g id="flourish-quarter">
          {/* top sweep running from the centre out to the corner */}
          <path d="M500 64 C420 64 360 28 270 40 C190 52 150 110 150 170" />
          {/* little curl at the top centre */}
          <path d="M500 64 C468 64 452 42 424 44 C396 46 390 74 412 80 C430 84 440 68 430 60" />
          {/* corner spiral */}
          <path d="M150 170 C150 215 105 225 85 195 C68 168 92 140 118 152 C132 159 128 176 116 174" />
          {/* side rail down to the centre line, ending in a leaf point */}
          <path d="M150 170 C150 250 110 300 95 350" />
          <path d="M95 350 C84 336 72 334 58 338 C70 346 82 350 95 350" />
          {/* tendril hanging from the sweep */}
          <path d="M270 40 C268 84 302 104 332 92 C354 83 350 58 330 62 C318 65 320 80 330 78" />
          {/* leaves */}
          <path d="M214 62 C200 40 218 22 240 28 C238 48 230 58 214 62Z" />
          <path d="M150 170 C128 160 112 128 128 108 C148 120 154 146 150 170Z" />
          <path d="M96 300 C70 296 50 268 58 244 C82 254 96 276 96 300Z" />
          {/* small hand-drawn star */}
          <polygon
            points={STAR5}
            transform="translate(232 104) rotate(-14) scale(1.5)"
            strokeWidth="1.4"
          />
          <polygon
            points={STAR5}
            transform="translate(70 120) rotate(10) scale(0.9)"
            strokeWidth="1.4"
          />
        </g>
      </defs>
      <use href="#flourish-quarter" />
      <use href="#flourish-quarter" transform="translate(1000 0) scale(-1 1)" />
      <use href="#flourish-quarter" transform="translate(0 700) scale(1 -1)" />
      <use href="#flourish-quarter" transform="translate(1000 700) scale(-1 -1)" />
    </svg>
  );
}
