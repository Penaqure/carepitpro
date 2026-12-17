import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";

export default function CallToAction({ title, text, service }: { title: string; text: string; service?: string }) {
  return (
    <section className="cta">
      <div className="wrap">
        <h2>{title}</h2>
        <div>
          <p>{text}</p>
          <div className="actions">
            <Link className="button button-dark" href={service ? `/contact?service=${service}` : "/contact"}>Send an enquiry</Link>
            {whatsappLink && <a className="text-link" href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label={`Message ${site.name} on WhatsApp`}>Message us on WhatsApp</a>}
          </div>
        </div>
      </div>
    </section>
  );
}
