import Link from "next/link";
import SocialLinks from "./SocialLinks";

const links = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/skills/", label: "Skills" },
  { href: "/projects/", label: "Portfolio" },
  { href: "/cv-resume/", label: "CV / Resume" },
  { href: "/contact/", label: "Contact" }
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-identity">
            <Link className="footer-brand" href="/">Rafi Ahammed Ullas</Link>
            <p className="footer-tagline">
              Personal website · Computer Science &amp; Engineering · Design · Journeys
            </p>
            <SocialLinks className="footer-socials" />
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            {links.map((link) => (
              <Link href={link.href} key={link.href}>{link.label}</Link>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Rafi Ahammed Ullas. All rights reserved.</span>
          <span>Built with care.</span>
        </div>
      </div>
    </footer>
  );
}
