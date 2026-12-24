"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { appearance, workshop } from "@/lib/content";

type Side = "drive" | "look";
const sides = [
  { id: "drive" as Side, title: ["Drive", "better"], image: "/images/workshop.jpg", alt: "Gloved hands fitting a new oil filter", items: workshop, href: "/services#drive-better", cta: "See workshop services" },
  { id: "look" as Side, title: ["Drive", "Protected"], image: "/images/polishing.jpg", alt: "A machine polisher working on glossy black paint", items: appearance, href: "/services#drive-protected", cta: "See paint and protection" },
];

/** The tagline, opened up: the blue bar parts the two halves of the business. */
export default function SplitHero() {
  const [active, setActive] = useState<Side | null>(null);
  return (
    <section className="split" data-active={active ?? "none"} onPointerLeave={() => setActive(null)} aria-label="What we do">
      <h1 className="sr-only">Carepit Pro: drive better, drive protected. Car care in Mohamed Bin Zayed City, Abu Dhabi</h1>
      {sides.map((s) => (
        <div key={s.id} className={`panel panel-${s.id}`} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(s.id)} onFocus={() => setActive(s.id)}>
          <div className="panel-image"><Image src={s.image} alt={s.alt} fill preload sizes="(max-width: 800px) 100vw, 68vw" /></div>
          <div className="panel-body">
            <p className="panel-title" aria-hidden="true">{s.title[0]}<br />{s.title[1]}</p>
            <ul>{s.items.map((i) => <li key={i.id}><Link href={`/services/${i.slug}`}>{i.name}</Link></li>)}</ul>
            <Link href={s.href} className="text-link">{s.cta}</Link>
          </div>
        </div>
      ))}
      <span className="split-bar" aria-hidden="true" />
    </section>
  );
}
