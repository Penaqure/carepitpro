"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import AccessoryArt from "@/components/AccessoryArt";
import { services } from "@/lib/services";

/** Every service behind one set of tabs: the list on the left, the chosen service on the right. */
export default function ServiceExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = services[active];
  const move = (e: React.KeyboardEvent, i: number) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (i + step + services.length) % services.length;
    setActive(next); tabs.current[next]?.focus();
  };
  return (
    <section className="explorer"><div className="wrap">
      <div className="explorer-head">
        <h2>Our services</h2>
        <p>Maintenance in the workshop, protection in the booth. Choose a service to see what it covers.</p>
      </div>
      <div className="explorer-body">
        <div className="explorer-tabs" role="tablist" aria-label="Services" aria-orientation="vertical">
          {services.map((o, i) => (
            <button key={o.id} ref={(el) => { tabs.current[i] = el; }} role="tab" id={`tab-${o.id}`} aria-controls="explorer-panel"
              aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)} onKeyDown={(e) => move(e, i)}>
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{o.name}
            </button>
          ))}
        </div>
        <div className="explorer-panel" id="explorer-panel" role="tabpanel" aria-labelledby={`tab-${s.id}`} key={s.id}>
          <div className="explorer-copy">
            <p className="explorer-group">{s.group}</p>
            <h3>{s.title}</h3>
            <p>{s.lead}</p>
            <ul>{s.covers.slice(0, 3).map((c) => <li key={c}>{c}</li>)}</ul>
            <Link className="button" href={`/services/${s.slug}`}>Find out more</Link>
          </div>
          <div className="explorer-visual service-visual">
            {s.image
              ? <Image src={s.image.src} alt={s.image.alt} fill sizes="(max-width: 800px) 100vw, 40vw" style={{ objectPosition: s.image.position }} />
              : <AccessoryArt id={s.art!} />}
          </div>
        </div>
      </div>
    </div></section>
  );
}
