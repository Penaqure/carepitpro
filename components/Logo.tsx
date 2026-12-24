import { markAccent, markMain, tagAccent, tagMain } from "./logo-paths";

/** Uses the text colour for "CARE" and "PRO", and --logo-accent for "PIT". */
export default function Logo({ tagline = false, className }: { tagline?: boolean; className?: string }) {
  return (
    <svg className={className} viewBox={tagline ? "98 407 884 274" : "98 407 884 174"} role="img"
      aria-label={tagline ? "Carepit Pro. Drive better, drive protected." : "Carepit Pro"} fillRule="evenodd">
      <path d={markMain} fill="currentColor" />
      <path d={markAccent} fill="var(--logo-accent)" />
      {tagline && <><path d={tagMain} fill="currentColor" /><path d={tagAccent} fill="var(--logo-accent)" /></>}
    </svg>
  );
}
