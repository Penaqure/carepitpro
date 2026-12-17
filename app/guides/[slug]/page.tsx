import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CallToAction from "@/components/CallToAction";
import GuideList from "@/components/GuideList";
import JsonLd from "@/components/JsonLd";
import { guides } from "@/lib/guides";
import { breadcrumbs, businessRef, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return guides.find((g) => g.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = await find(params);
  return pageMeta({ title: g.title, description: `${g.summary} A short guide from Carepit Pro, Abu Dhabi.`, path: `/guides/${g.slug}`, type: "article" });
}

export default async function GuidePage({ params }: Props) {
  const g = await find(params);
  return (
    <>
      <article>
        <header className="page-head"><div className="wrap">
          <Link className="back" href="/guides">Guides</Link>
          <h1>{g.title}</h1>
          <p className="lead">{g.lead}</p>
        </div></header>
        {g.lights && (
          <div className="lights wrap">
            <table>
              <caption className="sr-only">Common warning lights, what they mean and what to do</caption>
              <thead><tr><th scope="col">Light</th><th scope="col">What it can mean</th><th scope="col">What to do</th></tr></thead>
              <tbody>
                {g.lights.map((l) => (
                  <tr key={l.name}><th scope="row">{l.name}<span className={`level level-${l.level}`}>{l.level === "red" ? "Red: act now" : "Amber: check soon"}</span></th><td>{l.meaning}</td><td>{l.action}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="guide-body wrap">
          {g.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              <div>{s.text && <p>{s.text}</p>}{s.list && <ul>{s.list.map((i) => <li key={i}>{i}</li>)}</ul>}</div>
            </section>
          ))}
          <p className="guide-related">Related service: <Link className="text-link" href={g.related.href}>{g.related.label}</Link></p>
        </div>
      </article>
      <aside className="more-guides" aria-labelledby="more-title"><div className="wrap">
        <h2 id="more-title">More guides</h2>
        <GuideList guides={guides.filter((o) => o.slug !== g.slug)} />
      </div></aside>
      <CallToAction title="Want us to take a look?" text="Tell us about the car and what you noticed." service={g.related.service} />
      <JsonLd data={{
        "@context": "https://schema.org", "@graph": [
          { "@type": "Article", headline: g.title, description: g.summary, url: `${site.url}/guides/${g.slug}`, image: `${site.url}/images/share-card.jpg`, inLanguage: "en", author: businessRef, publisher: businessRef },
          breadcrumbs([["Home", "/"], ["Guides", "/guides"], [g.title, `/guides/${g.slug}`]]),
        ],
      }} />
    </>
  );
}
