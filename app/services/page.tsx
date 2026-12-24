import Image from "next/image";
import Link from "next/link";
import Bottles from "@/components/Bottles";
import CallToAction from "@/components/CallToAction";
import { appearance, workshop } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Car service and detailing in Abu Dhabi",
  description: "Oil and fluid care, mechanical and electrical assistance, ceramic polishing, graphene and borophene coatings, PPF and window tinting in Mohamed Bin Zayed City, Abu Dhabi.",
  path: "/services",
});

function Group({ id, title, intro, image, alt, items, flip, first }: { id: string; title: string; intro: string; image: string; alt: string; items: typeof workshop; flip?: boolean; first?: boolean }) {
  return (
    <section id={id} className={`group${flip ? " group-flip" : ""}`}>
      <div className="group-image"><Image src={image} alt={alt} fill preload={first} sizes="(max-width: 800px) 100vw, 42vw" /></div>
      <div className="group-body">
        <h2>{title}</h2>
        <p className="lead">{intro}</p>
        <dl>
          {items.map((s) => (
            <div key={s.id}>
              <dt>{s.name}</dt>
              <dd>{s.text} <Link className="text-link" href={`/services/${s.slug}`} aria-label={`More about ${s.name.toLowerCase()}`}>What is included</Link></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default function Services() {
  return (
    <>
      <header className="page-head"><div className="wrap">
        <h1>What we do for your car</h1>
        <p className="lead">Routine workshop care in one room, paint and finish in the other. We agree the scope and price with you first.</p>
      </div></header>
      <Group id="drive-better" title="Drive better" intro="Routine maintenance and practical workshop support, explained clearly and carried out with care." image="/images/workshop.jpg" alt="Gloved hands fitting a new oil filter in an engine bay" items={workshop} first />
      <Group id="drive-protected" title="Drive Protected" intro="Paint, coating, film and glass work, planned around the vehicle's condition and the finish you want." image="/images/polishing.jpg" alt="A machine polisher working on glossy black paint" items={appearance} flip />
      <Bottles />
      <CallToAction title="Not sure which one you need?" text="Describe what you notice about the car, and we will suggest where to start." />
    </>
  );
}
