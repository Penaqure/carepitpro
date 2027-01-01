import Link from "next/link";
import AccessoryArt from "@/components/AccessoryArt";
import Bottles from "@/components/Bottles";
import CallToAction from "@/components/CallToAction";
import GuideList from "@/components/GuideList";
import Polish from "@/components/Polish";
import ServicesVideo from "@/components/ServicesVideo";
import SplitHero from "@/components/SplitHero";
import ServiceExplorer from "@/components/ServiceExplorer";
import Values from "@/components/Values";
import { accessories, appearance, workshop } from "@/lib/content";
import { guides } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Carepit Pro | Oil change, ceramic polishing, PPF and tinting in Abu Dhabi",
  description: site.description,
  path: "/",
});

export default function Home() {
  return (
    <>
      <SplitHero />
      <section className="intro wrap">
        <div>
          <p className="eyebrow">Car care in Mohamed Bin Zayed City</p>
          <p className="statement">We look after cars, and the people who rely on them every day.</p>
        </div>
        <div>
          <p>Carepit Pro brings workshop care, paint protection and car accessories together in one shop in Zone 24. Oil and fluids, mechanical and electrical help, ceramic polishing, coatings, film and tint, all handled by one team.</p>
          <p>We use premium products matched to your vehicle, explain the work in plain words, and agree the price with you before anything begins.</p>
          <Link className="text-link" href="/about">About Carepit Pro</Link>
        </div>
      </section>
      <section className="glance" aria-labelledby="glance-title"><div className="wrap">
        <h2 id="glance-title">Carepit Pro at a glance</h2>
        <ul>
          <li><strong>{workshop.length + appearance.length}</strong><span>services for maintenance and protection</span></li>
          <li><strong>{accessories.length}</strong><span>accessory ranges, fitted to your car</span></li>
          <li><strong>2</strong><span>dedicated rooms: workshop and protection booth</span></li>
          <li><strong>1</strong><span>shop in Mohamed Bin Zayed City, Zone 24</span></li>
        </ul>
      </div></section>
      <ServiceExplorer />
      <ServicesVideo />
      <Polish />
      <section className="home-accessories"><div className="wrap">
        <div className="home-accessories-head">
          <h2>Small things that make a difference</h2>
          <p>Wipers, headlight bulbs, fluids, car care accessories and 3D mats. Tell us the make, model and year, and we check the fit.</p>
        </div>
        <ul>{accessories.map((a) => <li key={a.id}><Link href={`/accessories#${a.id}`}><AccessoryArt id={a.id} /><h3>{a.name}</h3></Link></li>)}</ul>
      </div></section>
      <Values />
      <Bottles />
      <section className="home-guides wrap">
        <div><h2>Good to know between visits</h2><Link className="text-link" href="/guides">See all guides</Link></div>
        <GuideList guides={guides.slice(0, 3)} />
      </section>
      <CallToAction title="Tell us what your car needs" text="Send a few details and we will reply with the next step. If you are not sure what is wrong, just describe it." />
    </>
  );
}
