import { profile } from "@/data/portfolio";

/**
 * The hand-lettered "Hailey Kim" logo. The PNG is used as a mask so the
 * colour comes from CSS (.hero-name-img). The inline filter thickens the
 * strokes a touch (dilate) and then softens the edges (blur).
 */
export default function HeroName() {
  return (
    <>
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <filter id="logo-soft" x="-5%" y="-5%" width="110%" height="110%">
          <feMorphology in="SourceGraphic" operator="dilate" radius="1.3" result="bold" />
          <feGaussianBlur in="bold" stdDeviation="1.6" />
        </filter>
      </svg>
      <span className="hero-name-img" role="img" aria-label={profile.name} />
    </>
  );
}
