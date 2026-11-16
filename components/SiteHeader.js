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

function PortfolioQr({ className = "" }) {
  return <img className={className} src="https://quickchart.io/qr?text=https%3A%2F%2Frafi-portfolio-rafi-ahammed-ullas.vercel.app%2F&size=240&margin=2" alt="Scan to open Rafi Ahammed Ullas portfolio" width="240" height="240" />;
}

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
          <span className="brand-emblem brand-qr"><PortfolioQr /></span>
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
