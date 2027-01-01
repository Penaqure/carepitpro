import { values } from "@/lib/content";

export default function Values({ title = "What we stand for" }: { title?: string }) {
  return (
    <section className="values"><div className="wrap">
      <h2>{title}</h2>
      <dl>{values.map((v) => <div key={v.name}><dt>{v.name}</dt><dd>{v.text}</dd></div>)}</dl>
    </div></section>
  );
}
