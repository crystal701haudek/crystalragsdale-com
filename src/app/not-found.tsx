import Link from "next/link";

export default function NotFound() {
  return (
    <section>
      <div className="wrap">
        <h1>Page not found</h1>
        <p style={{ margin: "16px 0 24px" }}>That page is not on this site.</p>
        <Link className="btn primary" href="/">
          Return home
        </Link>
      </div>
    </section>
  );
}
