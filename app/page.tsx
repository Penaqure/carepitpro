import Link from "next/link";
import AccessoryArt from "@/components/AccessoryArt";
import Bottles from "@/components/Bottles";
import CallToAction from "@/components/CallToAction";
import GuideList from "@/components/GuideList";
import Polish from "@/components/Polish";
import ServicesVideo from "@/components/ServicesVideo";
import ShopTour from "@/components/ShopTour";
import SplitHero from "@/components/SplitHero";
import { accessories } from "@/lib/content";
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
        <p className="statement">Oil care, mechanical and electrical help, ceramic polishing, PPF, tinting and car accessories, all in one shop in Mohamed Bin Zayed City.</p>
        <div>
          <p>Every driver gets the same welcome here, whatever they drive. We explain the work in plain words, and you confirm the price before we begin.</p>
          <Link className="text-link" href="/about">How a visit works</Link>
        </div>
      </section>
      <ServicesVideo />
      <Polish />
      <ShopTour />
      <section className="home-accessories"><div className="wrap">
        <div className="home-accessories-head">
          <h2>Small things that make a difference</h2>
          <p>Wipers, lights, fragrances and cabin essentials. Tell us the make, model and year, and we check the fit.</p>
        </div>
        <ul>{accessories.map((a) => <li key={a.id}><Link href={`/accessories#${a.id}`}><AccessoryArt id={a.id} /><h3>{a.name}</h3></Link></li>)}</ul>
      </div></section>
      <Bottles />
      <section className="home-guides wrap">
        <div><h2>Good to know between visits</h2><Link className="text-link" href="/guides">See all guides</Link></div>
        <GuideList guides={guides.slice(0, 3)} />
      </section>
      <CallToAction title="Tell us what your car needs" text="Send a few details and we will reply with the next step. If you are not sure what is wrong, just describe it." />
    </>
  );
}
