import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/skills/", label: "Skills" },
  { href: "/projects/", label: "Projects" },
  { href: "/cv-resume/", label: "CV / Resume" },
  { href: "/contact/", label: "Contact" }
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Rafi Ahammed Ullas home">
          <span className="brand-mark" aria-hidden="true">RU</span>
          <span className="brand-copy">
            <span className="brand-name">Rafi Ahammed Ullas</span>
            <small>Portfolio · Rajshahi, Bangladesh</small>
          </span>
        </Link>
        <details className="site-menu">
          <summary>Menu</summary>
          <nav className="main-nav" aria-label="Main navigation">
            {links.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}
          </nav>
        </details>
        <a className="header-cta" href="mailto:engrrafi866@gmail.com">Get in touch</a>
      </div>
    </header>
  );
}
