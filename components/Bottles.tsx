import Image from "next/image";
import Link from "next/link";

export default function Bottles() {
  return (
    <section className="bottles">
      <Image src="/images/coatings.jpg" alt="Carepit Pro graphene and borophene coating bottles with their boxes" width={1752} height={897} sizes="100vw" />
      <div className="wrap">
        <h2>Graphene or borophene?</h2>
        <div>
          <p>The name on the bottle matters less than the product, the preparation and the written terms. We compare them with you before you choose.</p>
          <Link className="text-link" href="/services/graphene-borophene#compare">Compare the two coatings</Link>
          <p className="small">Packaging shown is a concept.</p>
        </div>
      </div>
    </section>
  );
}
