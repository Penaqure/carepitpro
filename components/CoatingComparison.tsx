import { coatingComparison } from "@/lib/content";

export default function CoatingComparison() {
  return (
    <section id="compare" className="coatings">
      <div className="wrap">
        <div className="coatings-head">
          <h2>Graphene or borophene?</h2>
          <p className="lead">Two material names, and results that depend on the actual product. Compare the coating system, the preparation and the written package.</p>
        </div>
        <table className="compare">
          <caption className="sr-only">Graphene and borophene coatings compared</caption>
          <thead><tr><td /><th scope="col">Graphene</th><th scope="col">Borophene</th></tr></thead>
          <tbody>
            {coatingComparison.map((r) => (
              <tr key={r.topic}><th scope="row">{r.topic}</th><td data-label="Graphene">{r.graphene}</td><td data-label="Borophene">{r.borophene}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="small">General guidance on the two categories. Ask us for the specification and warranty terms of the product we recommend. Packaging shown is a concept.</p>
      </div>
    </section>
  );
}
