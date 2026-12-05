// One set of keyframes per case: keyframe offsets cannot come from a custom property.

const pct = (x: number) => `${Math.max(0, Math.min(100, x)).toFixed(1)}%`

function frames(
  i: number,
  n: number,
  reach: [number, number],
  off: string,
  on: string,
  out: string,
) {
  const w = 100 / (n - 1)
  const c = i * w
  const hold = reach[0] * w
  const fade = reach[1] * w
  const parts: string[] = []
  if (i > 0) parts.push(`0%,${pct(c - fade)}{${off}}`)
  parts.push(`${i > 0 ? pct(c - hold) : "0%"},${i < n - 1 ? pct(c + hold) : "100%"}{${on}}`)
  if (i < n - 1) parts.push(`${pct(c + fade)},100%{${out}}`)
  return parts.join("")
}

/** The keyframes and their bindings, for `<style>` inside `.cases`. */
export function caseMotion(n: number): string {
  const rules: string[] = []
  for (let i = 0; i < n; i++) {
    rules.push(
      `@keyframes case-text-${i}{${frames(i, n, [0.38, 0.5], "opacity:0;translate:0 3rem", "opacity:1;translate:0 0", "opacity:0;translate:0 -3rem")}}`,
      `@keyframes case-shots-${i}{${frames(i, n, [0.15, 0.75], "opacity:0;translate:0 5rem;scale:.9", "opacity:1;translate:0 0;scale:1", "opacity:0;translate:0 -2.5rem;scale:1.08")}}`,
      `@keyframes case-nav-${i}{${frames(i, n, [0.38, 0.5], "background:transparent;color:var(--site-muted)", "background:var(--site-accent-soft);color:var(--site-accent)", "background:transparent;color:var(--site-muted)")}}`,
      `.cases .case-text.k${i}{animation-name:case-text-${i}}`,
      `.cases .case-shots.k${i}{animation-name:case-shots-${i}}`,
      `.cases .cases-nav .k${i}{animation-name:case-nav-${i}}`,
    )
  }
  return `@media (min-width:1024px) and (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){${rules.join("")}}}`
}
