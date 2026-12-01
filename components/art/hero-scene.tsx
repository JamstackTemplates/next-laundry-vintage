import type { CSSProperties } from 'react';
import { asset } from '../../lib/paths';

/**
 * The home page painting: a 1920s pressing room with a steaming shirt press, claim-tagged shirts on
 * a brass rail, copper steam pipe on subway tile and the cargo trike outside the arched window.
 * public/hero-light.webp is the sunny morning version and public/hero-dark.webp the same scene lit
 * by lamps at night. `.hero-art` in app/tailwind.input.css picks one to follow the theme toggle, so
 * only the active theme's image is downloaded.
 */
export function HeroScene({ className = '' }: { className?: string }) {
  const style = {
    '--hero-light': `url("${asset('/hero-light.webp')}")`,
    '--hero-dark': `url("${asset('/hero-dark.webp')}")`,
  } as CSSProperties;
  return (
    <div
      role="img"
      aria-label="Painted pressing room: steam rising from a shirt press, pressed shirts with claim tags on a brass rail, and a cargo trike outside the window"
      className={`hero-art ${className}`}
      style={style}
    />
  );
}
