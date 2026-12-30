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
  lights: <>
    <circle className="glow" cx="200" cy="82" r="66" /><path className="line" d="M176 124 Q150 106 150 80 A50 50 0 0 1 250 80 Q250 106 224 124Z M176 136H224 M180 148H220 M188 160H212" />
    <path className="accent lamp" d="M180 84 L192 70 L200 88 L208 70 L220 84" />
  </>,
  fluids: <>
    <path className="line" d="M132 112 H228 L240 178 H120Z M156 112V96H204V112 M228 120 L316 80 M236 136 L320 90 M132 124 Q102 124 104 148 Q106 168 124 168" />
    <path className="accent" d="M126 146 H234" />
    <path className="accent drip" d="M326 98 Q338 118 326 128 Q314 118 326 98Z" />
  </>,
  care: <>
    <path className="line" d="M150 96 H250 Q262 96 262 110 V166 Q262 178 250 178 H150 Q138 178 138 166 V110 Q138 96 150 96Z M182 96V80H218V96" /><path className="accent" d="M138 136 Q170 126 200 136 T262 136" />
    <g className="vapour"><path d="M186 68 Q176 54 186 42 T186 16" /><path d="M214 68 Q224 54 214 42 T214 16" /></g>
  </>,
  mats: <>
    <path className="line" d="M110 56 H290 L332 178 H68Z M126 72 H274 L308 162 H92Z M117 98 H283 M108 122 H292" />
    <path className="accent pad" d="M174 132 H226 Q234 132 234 140 V148 Q234 156 226 156 H174 Q166 156 166 148 V140 Q166 132 174 132Z" />
  </>,
  polisher: <>
    <path className="line" d="M30 172 H370" /><path className="accent gloss" d="M50 182 H350" />
    <g className="buff"><ellipse className="line" cx="200" cy="158" rx="72" ry="10" /><path className="line" d="M146 156 V142 H254 V156 M176 142 V104 Q176 88 192 88 H298 Q314 88 314 104 V112 Q314 122 304 122 H232 V142 M290 88 V70 H330 V88" /></g>
    <path className="accent spark" d="M80 100 v20 M70 110 h20 M330 136 v16 M322 144 h16" />
  </>,
  lattice: <>
    {[
      "M177.5 35.0 L200.0 48.0 L200.0 74.0 L177.5 87.0 L155.0 74.0 L155.0 48.0Z",
      "M222.5 35.0 L245.0 48.0 L245.0 74.0 L222.5 87.0 L200.0 74.0 L200.0 48.0Z",
      "M155.0 74.0 L177.5 87.0 L177.5 113.0 L155.0 126.0 L132.5 113.0 L132.5 87.0Z",
      "M200.0 74.0 L222.5 87.0 L222.5 113.0 L200.0 126.0 L177.5 113.0 L177.5 87.0Z",
      "M245.0 74.0 L267.5 87.0 L267.5 113.0 L245.0 126.0 L222.5 113.0 L222.5 87.0Z",
      "M177.5 113.0 L200.0 126.0 L200.0 152.0 L177.5 165.0 L155.0 152.0 L155.0 126.0Z",
      "M222.5 113.0 L245.0 126.0 L245.0 152.0 L222.5 165.0 L200.0 152.0 L200.0 126.0Z",
    ].map((d, i) => <path key={d} className={i === 3 ? "accent hex" : "line hex"} d={d} style={{ animationDelay: `${i * 0.12}s` }} />)}
  </>,
  film: <>
    <path className="line" d="M40 150 V122 Q42 106 70 102 L130 96 L178 64 Q190 58 206 58 H282 Q298 58 310 70 L340 100 Q362 104 362 122 V150 M40 150 H78 M122 150 H278 M322 150 H362 M186 70 L152 96 H244 V70Z M256 70 V96 H322 L300 74 Q296 70 288 70Z" />
    <circle className="line" cx="100" cy="150" r="22" /><circle className="line" cx="300" cy="150" r="22" />
    <path className="accent wrap" d="M42 124 Q44 108 70 104 L132 98 L176 68" />
    <circle className="accent stone" cx="16" cy="92" r="4" />
  </>,
  tint: <>
    <g className="sun"><circle className="line" cx="54" cy="44" r="14" /><path className="line" d="M54 18 v-10 M54 70 v10 M28 44 h-10 M80 44 h10 M36 26 l-7 -7 M72 62 l7 7 M72 26 l7 -7 M36 62 l-7 7" /></g>
    <path className="tintfill" d="M120 128 L170 66 H330 V128Z" />
    <path className="line" d="M90 176 V118 L156 40 H338 Q360 40 360 62 V176 M120 128 L170 66 H330 V128Z" />
    <path className="accent" d="M120 128 H330" />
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
