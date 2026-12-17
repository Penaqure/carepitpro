"use client";
import { useEffect, useRef } from "react";

/** A real sequence, so the line fills as the reader moves through it. */
export default function Steps({ steps }: { steps: { name: string; text: string }[] }) {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = list.current!;
    let queued = 0;
    const update = () => {
      queued = 0;
      const box = el.getBoundingClientRect(), line = innerHeight * 0.68;
      el.style.setProperty("--progress", String(Math.min(1, Math.max(0, (line - box.top) / box.height))));
      for (const li of el.children) li.toggleAttribute("data-reached", li.getBoundingClientRect().top + 12 < line);
    };
    const ask = () => { if (!queued) queued = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => { removeEventListener("scroll", ask); removeEventListener("resize", ask); cancelAnimationFrame(queued); };
  }, []);
  return (
    <ol className="steps" ref={list}>
      {steps.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.text}</p></li>)}
    </ol>
  );
}
