import Link from "next/link";
import LiveClock from "./LiveClock";

const links = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/skills/", label: "Skills" },
  { href: "/projects/", label: "Portfolio" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/cv-resume/", label: "CV / Resume" },
  { href: "/contact/", label: "Contact" }
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Rafi Ahammed Ullas home">
          <span className="brand-name">Rafi Ahammed Ullas</span>
          <span className="brand-subtitle">Personal Portfolio</span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <LiveClock />

        <Link className="header-cta" href="/contact/">
          Contact Me
        </Link>
      </div>
    </header>
  );
}
