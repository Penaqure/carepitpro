import Image from "next/image";
import EnquiryForm from "@/components/EnquiryForm";
import Link from "next/link";
import { mapEmbed, mapLink, site, telLink, whatsappLink } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact and location in Abu Dhabi",
  description: "Send an enquiry to Carepit Pro or find the shop in Mohamed Bin Zayed City, Sector 24, Abu Dhabi. Tell us about your car and we will reply.",
  path: "/contact",
});

export default function Contact() {
  return (
    <>
      <header className="page-head"><div className="wrap">
        <h1>Tell us about your car</h1>
        <p className="lead">Fill in the form and we will get back to you. Only your name, phone number and the service are needed.</p>
      </div></header>
      <section className="contact wrap">
        <EnquiryForm />
        <aside>
          <h2>Find the shop</h2>
          <address>{site.address.area}, {site.address.sector}<br />{site.address.city}, {site.address.country}</address>
          <ul className="contact-links">
            <li><a className="text-link" href={mapLink} target="_blank" rel="noopener noreferrer">Open in Google Maps</a></li>
            {telLink && <li><a className="text-link" href={telLink}>Call {site.phone}</a></li>}
            {whatsappLink && <li><a className="text-link" href={whatsappLink} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></li>}
            {[site.email, ...site.otherEmails].filter(Boolean).map((email) => (
              <li key={email}><a className="text-link" href={`mailto:${email}`}>{email}</a></li>
            ))}
          </ul>
          <p className="contact-faq">Have a quick question? <Link className="text-link" href="/faq">Read the common answers</Link></p>
          {site.hours.length > 0 && <dl className="hours">{site.hours.map((h) => <div key={h.days}><dt>{h.days}</dt><dd>{h.time}</dd></div>)}</dl>}
          <Image src="/images/entrance.jpg" alt="The shop building: a covered forecourt with two roller doors" width={960} height={1280} sizes="(max-width: 800px) 100vw, 30vw" />
        </aside>
      </section>
      <iframe className="map" src={mapEmbed} title="Map of Mohamed Bin Zayed City, Sector 24" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
    </>
  );
}
