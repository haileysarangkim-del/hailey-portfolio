import { profile } from "@/data/portfolio";

/**
 * The hand-lettered "Hailey Kim" script. The PNG is used as a mask so the
 * colour comes from CSS (.hero-name-img) and can be changed in one place.
 */
export default function HeroName() {
  return <span className="hero-name-img" role="img" aria-label={profile.name} />;
}
