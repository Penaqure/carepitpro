import Link from "next/link";
import type { Guide } from "@/lib/guides";

export default function GuideList({ guides, as: Title = "h3" }: { guides: Guide[]; as?: "h2" | "h3" }) {
  return (
    <ul className="guide-list">
      {guides.map((g) => (
        <li key={g.slug}><Link href={`/guides/${g.slug}`}><Title>{g.title}</Title><p>{g.summary}</p></Link></li>
      ))}
    </ul>
  );
}
