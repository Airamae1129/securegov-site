import { useId } from "react";
import { BRAND, SHIELD_LEFT_PATH, SHIELD_PATH, STAR_PATHS } from "./brand";

/** The official SecureGov shield (navy / blue halves, twelve gold stars). Square box, shield centred. */
export function Shield({ className = "h-9 w-9" }: { className?: string }) {
  const clip = useId();
  return (
    <svg viewBox="-5 0 110 110" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <path d={SHIELD_PATH} />
        </clipPath>
      </defs>
      <path d={SHIELD_PATH} fill={BRAND.blue} />
      <path d={SHIELD_LEFT_PATH} fill={BRAND.navy} clipPath={`url(#${clip})`} />
      <g fill={BRAND.gold}>
        {STAR_PATHS.map((d, i) => <path key={i} d={d} />)}
      </g>
    </svg>
  );
}

interface LogoProps {
  /** "white" for dark backgrounds: white wordmark, gold tagline. "color": official navy wordmark. */
  variant?: "color" | "white";
  withWordmark?: boolean;
  /** Show "by Cyberhealth" under the wordmark. */
  tagline?: boolean;
  className?: string;
}

export function Logo({ variant = "color", withWordmark = true, tagline = true, className = "" }: LogoProps) {
  const dark = variant === "white";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} data-testid="sg-logo">
      <Shield />
      {withWordmark && (
        <span className="flex flex-col items-start leading-none">
          <span className="font-heading text-xl font-extrabold tracking-tight" style={{ color: dark ? "#FFFFFF" : BRAND.navy }}>
            SecureGov
          </span>
          {tagline && (
            <span
              className="mt-1 font-heading text-[11px] font-semibold tracking-[0.14em]"
              style={{ color: dark ? BRAND.gold : BRAND.goldText }}
            >
              by Cyberhealth
            </span>
          )}
        </span>
      )}
    </span>
  );
}
