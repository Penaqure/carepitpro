"use client";
import { useEffect, useRef } from "react";

const art: Record<string, React.ReactNode> = {
  wipers: <>
    <path className="line" d="M40 170 Q200 130 360 170 L330 50 Q200 22 70 50Z" />
    <g className="rain">{[[110, 70], [150, 110], [190, 60], [230, 120], [270, 75], [300, 125], [120, 140], [210, 95]].map(([x, y]) => <path key={x} d={`M${x} ${y}v9`} />)}</g>
    <g className="blade"><path className="accent" d="M130 168L176 48" /></g><g className="blade"><path className="accent" d="M240 160L286 46" /></g>
  </>,
  drl: <>
    <path className="line" d="M50 70 L300 40 Q352 60 340 118 L120 150 Q70 130 50 70Z" /><circle className="line" cx="262" cy="92" r="28" /><circle className="line" cx="186" cy="102" r="24" />
    <path className="accent lamp" d="M66 78 L290 52 Q334 64 326 106" />
  </>,
  disc: <>
    <g className="spin"><circle className="line" cx="200" cy="100" r="82" /><circle className="line" cx="200" cy="100" r="36" /><circle className="line" cx="200" cy="100" r="10" />
      {[0, 72, 144, 216, 288].map((a) => <circle key={a} className="line" cx="200" cy="77" r="4" transform={`rotate(${a} 200 100)`} />)}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} className="line" d="M196 50L204 34" transform={`rotate(${a} 200 100)`} />)}</g>
    <path className="accent" d="M252 24 A92 92 0 0 1 290 122 L262 112 A62 62 0 0 0 236 49Z" />
  </>,
  led: <>
    <circle className="glow" cx="200" cy="82" r="66" /><path className="line" d="M176 124 Q150 106 150 80 A50 50 0 0 1 250 80 Q250 106 224 124Z M176 136H224 M180 148H220 M188 160H212" />
    <path className="accent lamp" d="M180 84 L192 70 L200 88 L208 70 L220 84" />
  </>,
  fragrance: <>
    <path className="line" d="M150 96 H250 Q262 96 262 110 V166 Q262 178 250 178 H150 Q138 178 138 166 V110 Q138 96 150 96Z M182 96V80H218V96" /><path className="accent" d="M138 136 Q170 126 200 136 T262 136" />
    <g className="vapour"><path d="M186 68 Q176 54 186 42 T186 16" /><path d="M214 68 Q224 54 214 42 T214 16" /></g>
  </>,
  utility: <>
    <path className="line" d="M100 92 H300 V170 H100Z M166 92V170 M234 92V170" /><g className="lid"><path className="line" d="M92 92 H308 V72 H92Z" /><path className="accent" d="M178 72 V56 H222 V72" /></g>
  </>,
};

/** Each drawing works once when it scrolls into view, then again on hover. */
export default function AccessoryArt({ id }: { id: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const play = () => { el.classList.remove("play"); void el.getBoundingClientRect(); el.classList.add("play"); };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { play(); io.disconnect(); } }, { threshold: 0.7 });
    io.observe(el);
    const row = el.closest("li, .service-visual");
    row?.addEventListener("pointerenter", play);
    return () => { io.disconnect(); row?.removeEventListener("pointerenter", play); };
  }, []);
  return <svg ref={ref} className={`art art-${id}`} viewBox="0 0 400 200" aria-hidden="true">{art[id]}</svg>;
}
