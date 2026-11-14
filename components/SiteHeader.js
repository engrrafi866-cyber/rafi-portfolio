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
          <span className="brand-name">Rafi Ahammed Ullas</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          {links.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}
        </nav>
        <div className="header-clock" aria-label="Bangladesh date and time">
          <strong data-bangladesh-date>Loading…</strong>
          <time data-bangladesh-clock>--:--:--</time>
        </div>
        <Link className="header-cta" href="/contact/">Contact Me</Link>
      </div>
    </header>
  );
}
