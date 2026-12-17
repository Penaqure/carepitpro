"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Silent loop of the six services. It loads only when it is near the screen, pauses when it is out of view,
 * and does not start by itself for people who ask for less motion or less data.
 * To use real footage, replace the files in public/video and the two posters in public/images.
 */
export default function ServicesVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const wanted = useRef(true); // what the visitor chose with the button
  const [playing, setPlaying] = useState(false);

  const start = () => {
    const el = video.current!;
    if (!el.currentSrc) el.src = matchMedia("(max-width: 800px)").matches ? "/video/services-tall.mp4" : "/video/services-wide.mp4";
    el.muted = true;
    el.play().catch(() => {}); // blocked by the browser: the poster and the button stay
  };

  useEffect(() => {
    const el = video.current!;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || matchMedia("(prefers-reduced-motion: reduce)").matches) wanted.current = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (wanted.current) start(); } else el.pause();
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    wanted.current = !playing;
    if (playing) video.current!.pause(); else start();
  };

  return (
    <section className="film" aria-label="Our services in a short video">
      <picture>
        <source media="(max-width: 800px)" srcSet="/images/video-tall.jpg" width={1080} height={1350} />
        <img src="/images/video-wide.jpg" alt="" width={1600} height={900} loading="lazy" decoding="async" />
      </picture>
      <video ref={video} muted loop playsInline preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        aria-label="Silent video showing oil and filter changes, minor mechanical and electrical work, ceramic coating, polishing and detailing" />
      <button type="button" className="film-button" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"}>
        <svg viewBox="0 0 24 24" aria-hidden="true">{playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 4.8v14.4L19.5 12z" />}</svg>
      </button>
    </section>
  );
}
