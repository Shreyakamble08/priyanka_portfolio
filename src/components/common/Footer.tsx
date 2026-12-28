import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { navLinks, site } from "../../data/site";
import "./footer.css";

/** Shared footer: closing line, quick nav, contact links, dynamic year and back-to-top. */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Purple top divider + ambient glow */}
      <div className="footer__line" aria-hidden />
      <div className="footer__glow footer__glow--one" aria-hidden />
      <div className="footer__glow footer__glow--two" aria-hidden />

      <div className="container footer__grid">
        <div className="footer__brand">
          <p className="footer__big">
            Let the <em className="serif">signal</em>
            <br />
            keep moving.
          </p>
          <p className="mono footer__meta">
            {site.name} · {site.role}
          </p>
        </div>

        <nav aria-label="Footer" className="footer__col">
          <h2 className="mono footer__heading">Navigate</h2>
          <ul>
            {[...navLinks, { label: "Innovation Lab", to: "/lab" }].map((l) => (
              <li key={l.to}>
                <Link className="link-ul" to={l.to}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h2 className="mono footer__heading">Connect</h2>
          <ul>
            <li>
              <a className="link-ul" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            {site.socials.map((s) => (
              <li key={s.label}>
                {s.href ? (
                  <a
                    className="link-ul"
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {s.label}
                  </a>
                ) : (
                  <span
                    className="footer__off"
                    title="Add the URL in src/data/site.ts"
                  >
                    {s.label} <small>[ADD LINK]</small>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer__bar">
        <p className="mono">
          © {year} {site.name}. All rights reserved.
        </p>
        <button
          className="footer__top mono"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          Back to top <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  );
}