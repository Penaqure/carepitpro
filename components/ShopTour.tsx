"use client";
import Image from "next/image";
import { useState } from "react";

// x and y are the centre of the area, as a share of the picture.
const stops = [
  { id: "all", name: "Whole shop", text: "Two rooms, about 1,650 sq ft in total.", x: 0.5, y: 0.5, z: 1 },
  { id: "booth", name: "Polishing and ceramic booth", text: "A separate room for coating, polishing and detailing.", x: 0.27, y: 0.7, z: 1.95 },
  { id: "workshop", name: "Workshop", text: "Oil changes, minor mechanical and electrical work, and routine care.", x: 0.74, y: 0.62, z: 1.75 },
  { id: "accessories", name: "Accessories", text: "Wipers, headlight bulbs, fluids, car care accessories and 3D mats on display.", x: 0.3, y: 0.4, z: 2.2 },
  { id: "lounge", name: "Lounge and office", text: "A place to sit down and talk through the work.", x: 0.35, y: 0.18, z: 2.2 },
];

export default function ShopTour() {
  const [at, setAt] = useState(0);
  const s = stops[at];
  const shift = (c: number) => Math.min(0, Math.max(1 - s.z, 0.5 - c * s.z)) * 100;
  return (
    <section className="tour">
      <div className="wrap tour-head">
        <h2>Two rooms, one place for your car</h2>
        <div className="tour-stops" role="group" aria-label="Choose an area of the shop">
          {stops.map((o, i) => <button key={o.id} aria-pressed={i === at} onClick={() => setAt(i)}>{o.name}</button>)}
        </div>
      </div>
      <div className="tour-window">
        <div className="tour-image" style={{ transform: `translate(${shift(s.x)}%, ${shift(s.y)}%) scale(${s.z})` }}>
          <Image src="/images/shop.jpg" alt="Cutaway view of the shop: ceramic booth, accessories and lounge on the left, workshop on the right" fill sizes="100vw" quality={75} />
        </div>
      </div>
      <p className="wrap tour-caption" aria-live="polite"><strong>{s.name}.</strong> {s.text} <span>Design concept of the shop.</span></p>
    </section>
  );
}
