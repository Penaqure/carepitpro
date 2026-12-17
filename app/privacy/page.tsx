import Link from "next/link";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy notice",
  description: "What Carepit Pro does with the details you send through this website.",
  path: "/privacy",
});

// Describes what the code does today. Update it if you add analytics, adverts, cookies or a customer database.
const sections = [
  { heading: "What we collect", text: "The enquiry form asks for your name, your phone number and the service you need. You can also add your email address, your vehicle, a preferred time and a message." },
  { heading: "Why we use it", text: "To reply to your enquiry and arrange the work you ask about. We do not use it for advertising, and we do not sell it." },
  { heading: "Where it goes", text: "The website sends your enquiry to our mailbox as an email. Our hosting and email providers handle it on the way. The website does not keep its own copy. If you choose WhatsApp instead, your message goes through WhatsApp under its own privacy terms." },
  { heading: "Protection against spam", text: "When you send the form, the server holds your IP address in its memory for a short time to limit repeated messages. Our hosting provider may also keep standard server logs." },
  { heading: "Maps and cookies", text: "This website sets no advertising or analytics cookies. The Contact page shows a Google map, and Google may collect data and set its own cookies when the map loads." },
];

export default function Privacy() {
  return (
    <>
      <header className="page-head"><div className="wrap">
        <h1>Privacy notice</h1>
        <p className="lead">What happens to the details you send us through this website.</p>
      </div></header>
      <div className="guide-body wrap">
        {sections.map((s) => <section key={s.heading}><h2>{s.heading}</h2><div><p>{s.text}</p></div></section>)}
        <section>
          <h2>Your choices</h2>
          <div><p>You can ask to see, correct or delete the details you sent. {site.email
            ? <>Write to <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a>.</>
            : <>Use the <Link className="text-link" href="/contact?service=other">contact form</Link> and say what you would like us to do.</>}</p></div>
        </section>
      </div>
    </>
  );
}
