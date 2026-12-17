"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import ServicesMenu from "./ServicesMenu";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/accessories", label: "Accessories" },
  { href: "/guides", label: "Guides" },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <header className="header" data-open={open}>
      <Link href="/" className="header-logo" aria-label="Carepit Pro home" onClick={() => setOpen(false)}><Logo /></Link>
      <button className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="site-nav" className="nav" aria-label="Main">
        {links.map((l) => l.href === "/services" ? <ServicesMenu key={l.href} path={path} onNavigate={() => setOpen(false)} /> : (
          <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : path.startsWith(`${l.href}/`) ? "true" : undefined} onClick={() => setOpen(false)}>{l.label}</Link>
        ))}
        <Link href="/contact" className="button" aria-current={path === "/contact" ? "page" : undefined} onClick={() => setOpen(false)}>Send an enquiry</Link>
      </nav>
    </header>
  );
}
