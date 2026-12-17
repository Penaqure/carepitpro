import CallToAction from "@/components/CallToAction";
import GuideList from "@/components/GuideList";
import { guides } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Car care guides for Abu Dhabi drivers",
  description: "Short, practical car care guides: summer checks, washing off sand, warning lights and looking after a ceramic coating in the UAE climate.",
  path: "/guides",
});

export default function Guides() {
  return (
    <>
      <header className="page-head"><div className="wrap">
        <h1>Car care between visits</h1>
        <p className="lead">Short guides for heat, sand and everyday driving. General advice only: your owner's manual comes first.</p>
      </div></header>
      <section className="guides-all wrap"><GuideList guides={guides} as="h2" /></section>
      <CallToAction title="Rather have us look at it?" text="Tell us what you noticed and we will suggest where to start." />
    </>
  );
}
