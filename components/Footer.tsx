import Link from "next/link";
import Logo from "./Logo";
import { appearance, workshop } from "@/lib/content";
import { mapLink, site, telLink, whatsappLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <Logo tagline className="footer-logo" />
        <address>
          {site.address.area}, {site.address.sector}<br />{site.address.city}, {site.address.country}<br />
          <a href={mapLink} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
        </address>
        <ul className="footer-links">
          {[...workshop, ...appearance].map((s) => <li key={s.id}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}
        </ul>
        <ul className="footer-links">
          <li><Link href="/about">About</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/accessories">Accessories</Link></li>
          <li><Link href="/guides">Guides</Link></li>
          <li><Link href="/faq">Questions</Link></li>
          <li><Link href="/contact">Send an enquiry</Link></li>
          {telLink && <li><a href={telLink}>{site.phone}</a></li>}
          {whatsappLink && <li><a href={whatsappLink} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>}
          {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
          {site.instagram && <li><a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>}
        </ul>
        <p className="footer-note">Service and product availability is subject to confirmation. Vehicle images are illustrative. <Link href="/privacy">Privacy</Link></p>
      </div>
    </footer>
  );
}
