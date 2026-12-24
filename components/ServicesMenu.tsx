"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { appearance, workshop } from "@/lib/content";

const groups = [{ name: "Drive better", items: workshop }, { name: "Drive Protected", items: appearance }];

/** "Services" stays a normal link. The list opens on hover, or with the arrow button for touch and keyboard. */
export default function ServicesMenu({ path, onNavigate }: { path: string; onNavigate: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const hovering = useRef(false);
  const [open, setOpen] = useState(false);

  useEffect(() => { hovering.current = false; setOpen(false); }, [path]);
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  const hover = (e: React.PointerEvent, on: boolean) => {
    if (e.pointerType !== "mouse" || !matchMedia("(min-width: 801px)").matches) return;
    hovering.current = on;
    setOpen(on);
  };
  const go = () => { setOpen(false); onNavigate(); };

  return (
    <div ref={root} className="menu" data-open={open}
      onPointerEnter={(e) => hover(e, true)} onPointerLeave={(e) => hover(e, false)}
      onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={(e) => { if (e.key === "Escape" && open) { e.nativeEvent.stopPropagation(); setOpen(false); toggle.current?.focus(); } }}>
      <Link href="/services" className="menu-link" onClick={go}
        aria-current={path === "/services" ? "page" : path.startsWith("/services/") ? "true" : undefined}>Services</Link>
      <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="services-menu" aria-label="Show all services"
        onClick={() => setOpen(hovering.current ? true : !open)}>
        <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" /></svg>
      </button>
      <div id="services-menu" className="menu-panel">
        {groups.map((g) => (
          <div key={g.name}>
            <p id={`menu-${g.items[0].id}`}>{g.name}</p>
            <ul aria-labelledby={`menu-${g.items[0].id}`}>
              {g.items.map((s) => {
                const href = `/services/${s.slug}`;
                return <li key={s.id}><Link href={href} aria-current={path === href ? "page" : undefined} onClick={go}>{s.name}</Link></li>;
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
