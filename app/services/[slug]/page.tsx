import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AccessoryArt from "@/components/AccessoryArt";
import CallToAction from "@/components/CallToAction";
import CoatingComparison from "@/components/CoatingComparison";
import JsonLd from "@/components/JsonLd";
import Questions from "@/components/Questions";
import Steps from "@/components/Steps";
import { breadcrumbs, businessRef, pageMeta } from "@/lib/seo";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return services.find((s) => s.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await find(params);
  return pageMeta({ title: `${s.search} in Abu Dhabi`, description: `${s.lead} Carepit Pro, Mohamed Bin Zayed City.`, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const s = await find(params);
  const url = `${site.url}/services/${s.slug}`;
  return (
    <>
      <header className="service-head">
        <div className="service-copy">
          <Link className="back" href={`/services#${s.anchor}`}>Services: {s.group}</Link>
          <h1>{s.title}</h1>
          <p className="lead">{s.lead}</p>
          <div className="actions"><Link className="button" href={`/contact?service=${s.id}`}>Ask about this service</Link></div>
        </div>
        <div className="service-visual">
          {s.image
            ? <Image src={s.image.src} alt={s.image.alt} fill preload sizes="(max-width: 800px) 100vw, 46vw" style={{ objectPosition: s.image.position }} />
            : <AccessoryArt id={s.art!} />}
        </div>
      </header>
      <section className="scope wrap">
        <div><h2>What it usually includes</h2><ul>{s.covers.map((c) => <li key={c}>{c}</li>)}</ul></div>
        <div><h2>When to think about it</h2><ul>{s.signs.map((c) => <li key={c}>{c}</li>)}</ul></div>
      </section>
      {s.id === "graphene" && <CoatingComparison />}
      <section className="process process-tint"><div className="wrap">
        <div className="process-head">
          <h2>How the work goes</h2>
          <h3>What to tell us</h3><p>{s.tell}</p>
          <h3>Good to know</h3><p>{s.limit}</p>
          {["ceramic", "graphene"].includes(s.id) && <p><Link className="text-link" href="/guides/coated-car-care">How to look after a coated car</Link></p>}
        </div>
        <Steps steps={s.steps} />
      </div></section>
      <section className="ask wrap">
        <h2>Common questions</h2>
        <div><Questions items={s.questions} /><Link className="text-link" href="/faq">See all questions</Link></div>
      </section>
      <nav className="others" aria-labelledby="others-title"><div className="wrap">
        <h2 id="others-title">Other services</h2>
        <ul>{services.filter((o) => o.id !== s.id).map((o) => <li key={o.id}><Link href={`/services/${o.slug}`}>{o.name}</Link></li>)}</ul>
      </div></nav>
      <CallToAction title="Tell us about your car" text="Send the details and we will reply with the next step. You confirm the price before any work begins." service={s.id} />
      <JsonLd data={{
        "@context": "https://schema.org", "@graph": [
          { "@type": "Service", name: s.title, serviceType: s.search, description: s.lead, url, areaServed: { "@type": "City", name: site.address.city }, provider: businessRef },
          breadcrumbs([["Home", "/"], ["Services", "/services"], [s.title, `/services/${s.slug}`]]),
        ],
      }} />
    </>
  );
}
