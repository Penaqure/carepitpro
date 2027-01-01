import Image from "next/image";
import CallToAction from "@/components/CallToAction";
import Steps from "@/components/Steps";
import Values from "@/components/Values";
import { visitSteps } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About our car care shop in Abu Dhabi",
  description: "Carepit Pro brings routine vehicle care, appearance services and accessories together in Mohamed Bin Zayed City, Abu Dhabi.",
  path: "/about",
});

export default function About() {
  return (
    <>
      <header className="page-head"><div className="wrap">
        <h1>Premium care, closer to home</h1>
        <p className="lead">Carepit Pro brings routine vehicle care, appearance services and selected accessories together in Mohamed Bin Zayed City, Zone 24.</p>
      </div></header>
      <div className="about-image"><Image src="/images/car-polished.jpg" alt="The front of a glossy black car under strip lights" fill preload sizes="100vw" /></div>
      <section className="purpose wrap">
        <div><h2>Why we are here</h2><p>To make dependable car care more convenient, with clear advice, careful workmanship and respect for every customer.</p></div>
        <div><h2>Where we are going</h2><p>We want to be a car care name Abu Dhabi drivers come back to, because the service is consistent and the details are right. We are starting with one strong location.</p></div>
      </section>
      <Values title="Only the right care will do" />
      <section className="welcome"><div className="wrap">
        <h2>A premium standard with an open welcome</h2>
        <p className="lead">Whether you drive a supercar or the family SUV, you should feel equally welcome. The presentation is premium, the pricing is transparent, and the choices are based on what you need.</p>
      </div></section>
      <section className="process wrap">
        <div className="process-head"><h2>What happens when you visit</h2><p>The same five steps for every vehicle and every budget.</p></div>
        <Steps steps={visitSteps} />
      </section>
      <CallToAction title="Come and see us" text="Send an enquiry first if you would like to tell us about the car before you visit." />
    </>
  );
}
