// Official SecureGov mark: a shield split navy / blue with a ring of twelve gold stars,
// and the "SecureGov" wordmark with "by Cyberhealth" beneath. Geometry is in a
// 100 × 110 box (shield spans y 4–106); everything that draws the mark reads from here.

export const BRAND = {
  navy: "#1B305A", // left half of the shield, wordmark on light backgrounds
  blue: "#3B5B92", // right half of the shield
  gold: "#CDA03B", // stars, and the tagline on dark backgrounds
  goldText: "#A68429", // tagline on light backgrounds (darker for contrast)
};

type Pt = [number, number];
// Cubic/quadratic segments, clockwise from the top point; the first four run down the right side.
export const SHIELD_SEGMENTS: { c?: [Pt, Pt, Pt]; q?: [Pt, Pt] }[] = [
  { c: [[62, 7.5], [80, 12.5], [93, 16.5]] },
  { q: [[95.5, 17.5], [95.5, 20]] },
  { c: [[96, 50], [94, 66], [86, 80]] },
  { c: [[78, 93], [62, 102], [50, 106]] },
  { c: [[38, 102], [22, 93], [14, 80]] },
  { c: [[6, 66], [4, 50], [4.5, 20]] },
  { q: [[4.5, 17.5], [7, 16.5]] },
  { c: [[20, 12.5], [38, 7.5], [50, 4]] },
];
export const SHIELD_TOP: Pt = [50, 4];

const seg = (s: (typeof SHIELD_SEGMENTS)[number]) =>
  s.c ? `C${s.c.map((p) => p.join(" ")).join(", ")}` : `Q${s.q!.map((p) => p.join(" ")).join(", ")}`;

/** Full shield outline as an SVG path. */
export const SHIELD_PATH = `M${SHIELD_TOP.join(" ")} ${SHIELD_SEGMENTS.map(seg).join(" ")} Z`;
/** Left half: centre line down, then up the left side (segments 5–8). */
export const SHIELD_LEFT_PATH = `M50 106 ${SHIELD_SEGMENTS.slice(4).map(seg).join(" ")} Z`;

/** Twelve star centres on a circle, like the EU flag. */
export const STAR_CENTRES: Pt[] = Array.from({ length: 12 }, (_, k) => {
  const a = (k * Math.PI) / 6;
  return [50 + 30 * Math.sin(a), 50 - 30 * Math.cos(a)];
});

/** Five-pointed star points, point up. */
export function starPoints(cx: number, cy: number, outer = 5.6, inner = 2.25): Pt[] {
  return Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? inner : outer;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
}

export const STAR_PATHS = STAR_CENTRES.map(
  ([x, y]) => `M${starPoints(x, y).map((p) => p.map((n) => n.toFixed(2)).join(" ")).join(" L")} Z`,
);
