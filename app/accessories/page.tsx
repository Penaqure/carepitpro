import AccessoryArt from "@/components/AccessoryArt";
import CallToAction from "@/components/CallToAction";
import { accessories } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Car accessories in Abu Dhabi",
  description: "Wipers, headlight bulbs, lubricants and fluids, car care accessories and 3D floor mats at Carepit Pro in Mohamed Bin Zayed City, Abu Dhabi.",
  path: "/accessories",
});

export default function Accessories() {
  return (
    <>
      <header className="page-head"><div className="wrap">
        <h1>Accessories that fit your car</h1>
        <p className="lead">Wipers, headlight bulbs, lubricants, car care accessories and 3D mats. We confirm fit and suitability before anything is installed.</p>
      </div></header>
      <ul className="accessories">
        {accessories.map((a) => (
          <li key={a.id} id={a.id}><AccessoryArt id={a.id} /><div><h2>{a.name}</h2><p>{a.text}</p></div></li>
        ))}
      </ul>
      <CallToAction title="Not sure what fits?" text="Tell us the make, model and year, and what you are looking for. We will check what suits it." service="accessories" />
    </>
  );
}
