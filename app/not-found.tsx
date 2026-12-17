import Link from "next/link";

export default function NotFound() {
  return (
    <header className="page-head page-head-tall"><div className="wrap">
      <h1>This page is not here</h1>
      <p className="lead">The link may be old or mistyped.</p>
      <div className="actions"><Link className="button" href="/">Go to the home page</Link><Link className="text-link" href="/services">See services</Link></div>
    </div></header>
  );
}
