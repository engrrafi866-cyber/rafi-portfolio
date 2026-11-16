import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/skills/", label: "Skills" },
  { href: "/projects/", label: "Projects" },
  { href: "/cv-resume/", label: "CV / Resume" },
  { href: "/contact/", label: "Contact" }
];

const socialLinks = [
  { href: "https://www.facebook.com/rafiahammed66", label: "Facebook", mark: "f" },
  { href: "https://www.linkedin.com/in/rafi-ahammed-ullas-ab794a434/", label: "LinkedIn", mark: "in" },
  { href: "https://www.youtube.com/@rs-866", label: "YouTube", mark: "▶" }
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="institution-strip">
        <div className="institution-strip-inner">
          <span>PERSONAL PORTFOLIO</span>
          <span>Rajshahi, Bangladesh</span>
        </div>
      </div>
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Rafi Ahammed Ullas home">
          <span className="brand-emblem brand-qr" aria-label="Scan to open portfolio"><img src="data:image/png;base64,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" alt="Scan to open Rafi Ahammed Ullas portfolio" /></span>
          <span className="brand-copy"><span className="brand-name">Rafi Ahammed Ullas</span><small>Computer Science &amp; Engineering</small></span>
        </Link>
        <div className="header-nav-group">
          <nav className="main-nav" aria-label="Main navigation">
            {links.map((link) => (
              <Link href={link.href} key={link.href}>{link.label}</Link>
            ))}
          </nav>
          <nav className="header-socials" aria-label="Social media">
            {socialLinks.map((link) => (
              <a
                className={`header-social-icon header-social-${link.label.toLowerCase()}`}
                href={link.href}
                key={link.label}
                aria-label={link.label}
                title={link.label}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              >
                <span aria-hidden="true">{link.mark}</span>
              </a>
            ))}
          </nav>
        </div>
        <div className="header-clock" aria-label="Bangladesh date, time and Rajshahi weather">
          <strong data-bangladesh-date>Loading…</strong>
          <time data-bangladesh-clock>--:-- --</time>
          <span className="header-weather" data-weather-summary aria-label="Rajshahi weather" title="Rajshahi weather">—°C</span>
        </div>
      </div>
    </header>
  );
}
