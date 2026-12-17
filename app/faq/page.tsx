import CallToAction from "@/components/CallToAction";
import JsonLd from "@/components/JsonLd";
import Questions from "@/components/Questions";
import { faqs } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Car service and coating questions",
  description: "Answers about prices, visits, workshop jobs, coatings and accessories at Carepit Pro in Mohamed Bin Zayed City, Abu Dhabi.",
  path: "/faq",
});

export default function Faq() {
  return (
    <>
      <header className="page-head"><div className="wrap">
        <h1>Common questions</h1>
        <p className="lead">Prices, visits, coatings and what the workshop can do for you.</p>
      </div></header>
      <div className="faq">
        {faqs.map((f) => <section key={f.topic} className="ask wrap"><h2>{f.topic}</h2><Questions items={f.items} /></section>)}
      </div>
      <CallToAction title="Did we miss yours?" text="Send us the question. It helps to mention the make, model and year of the car." service="other" />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: faqs.flatMap((f) => f.items).map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
      }} />
    </>
  );
}
