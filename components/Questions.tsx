/** Built on <details>, so it works without JavaScript and with the browser's page search. */
export default function Questions({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="questions">
      {items.map((i) => <details key={i.q}><summary>{i.q}</summary><p>{i.a}</p></details>)}
    </div>
  );
}
