"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const W = 940, H = 1419; // size of the source pictures
const GRID = 12;

/** A dull, swirl-marked layer sits on top of the polished car. Moving over it wipes it away. */
export default function Polish() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const dull = useRef<HTMLImageElement | null>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const cells = useRef(new Set<number>());
  const frame = useRef(0);
  const [done, setDone] = useState(false);
  const [ready, setReady] = useState(false);

  const buff = useCallback((x: number, y: number, r = 150) => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    const from = last.current ?? { x, y };
    const steps = Math.max(1, Math.ceil(Math.hypot(x - from.x, y - from.y) / (r / 4)));
    ctx.globalCompositeOperation = "destination-out";
    for (let i = 1; i <= steps; i++) {
      const cx = from.x + ((x - from.x) * i) / steps, cy = from.y + ((y - from.y) * i) / steps;
      const g = ctx.createRadialGradient(cx, cy, r * 0.25, cx, cy, r);
      g.addColorStop(0, "rgba(0,0,0,.55)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      for (let gx = 0; gx < GRID; gx++) for (let gy = 0; gy < GRID; gy++)
        if (Math.hypot(((gx + 0.5) * W) / GRID - cx, ((gy + 0.5) * H) / GRID - cy) < r * 0.7) cells.current.add(gy * GRID + gx);
    }
    last.current = { x, y };
    if (cells.current.size > GRID * GRID * 0.6) setDone(true);
  }, []);

  /** Runs the polisher along a path on its own. */
  const run = useCallback((points: [number, number][], ms: number, r: number, after?: () => void) => {
    cancelAnimationFrame(frame.current);
    last.current = null;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms), at = t * (points.length - 1), i = Math.min(points.length - 2, Math.floor(at)), f = at - i;
      buff((points[i][0] + (points[i + 1][0] - points[i][0]) * f) * W, (points[i][1] + (points[i + 1][1] - points[i][1]) * f) * H, r);
      if (t < 1) frame.current = requestAnimationFrame(tick);
      else { last.current = null; after?.(); }
    };
    frame.current = requestAnimationFrame(tick);
  }, [buff]);

  const reset = useCallback(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx || !dull.current) return;
    cancelAnimationFrame(frame.current);
    ctx.globalCompositeOperation = "source-over";
    ctx.drawImage(dull.current, 0, 0, W, H);
    cells.current.clear(); last.current = null;
    setDone(false);
  }, []);

  useEffect(() => {
    const el = canvas.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false, loaded = false;
    // One short pass when the car scrolls into view shows what the surface does.
    const demo = () => { if (seen && loaded && !reduced) run([[0.02, 0.2], [0.4, 0.27], [0.75, 0.22], [0.5, 0.36], [0.1, 0.34]], 1700, 130); };
    const img = new window.Image();
    img.onload = () => { dull.current = img; loaded = true; reset(); setReady(true); demo(); };
    img.src = "/images/car-dull.jpg";
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen = true; io.disconnect(); demo(); } }, { threshold: 0.55 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(frame.current); img.onload = null; };
  }, [reset, run]);

  const move = (e: React.PointerEvent) => {
    if (done || !ready) return;
    const box = e.currentTarget.getBoundingClientRect();
    if (!last.current) cancelAnimationFrame(frame.current);
    const scale = Math.max(box.width / W, box.height / H); // same maths as object-fit: cover
    buff((e.clientX - box.left - (box.width - W * scale) / 2) / scale, (e.clientY - box.top - (box.height - H * scale) / 2) / scale);
  };
  const polishAll = () => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setDone(true);
    const rows: [number, number][] = [];
    for (let i = 0; i < 7; i++) { const y = 0.06 + i * 0.145; rows.push(i % 2 ? [1, y] : [0, y], i % 2 ? [0, y] : [1, y]); }
    run(rows, 2600, 190, () => setDone(true));
  };

  return (
    <section className="polish">
      <div className="polish-stage" data-done={done} onPointerMove={move}
        onPointerLeave={() => { last.current = null; }} onPointerUp={() => { last.current = null; }}>
        <Image src="/images/car-polished.jpg" alt="The front of a black car with clear, glossy paint" fill sizes="(max-width: 800px) 100vw, 55vw" />
        <canvas ref={canvas} width={W} height={H} aria-hidden="true" />
      </div>
      <div className="polish-copy">
        <h2>Polish this one yourself</h2>
        <p>Move across the car to clear the haze and swirl marks. In the booth it takes longer: we assess the paint first, then agree how much work it needs.</p>
        <div className="actions">
          <button className="button" onClick={done ? reset : polishAll} disabled={!ready}>{done ? "Start again" : "Polish it for me"}</button>
          <Link className="text-link" href="/contact?service=polishing">Ask about polishing</Link>
        </div>
        <p className="small">This is an illustration. Real results depend on the condition of your paint.</p>
      </div>
    </section>
  );
}
