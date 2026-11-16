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

const portfolioQrPath = "M4 4h7v1H4zM12 4h3v1H12zM16 4h7v1H16zM26 4h2v1H26zM30 4h7v1H30zM4 5h1v1H4zM10 5h1v1H10zM14 5h2v1H14zM17 5h2v1H17zM20 5h2v1H20zM23 5h1v1H23zM25 5h1v1H25zM30 5h1v1H30zM36 5h1v1H36zM4 6h1v1H4zM6 6h3v1H6zM10 6h1v1H10zM12 6h1v1H12zM14 6h1v1H14zM16 6h1v1H16zM18 6h1v1H18zM20 6h1v1H20zM22 6h1v1H22zM24 6h1v1H24zM26 6h1v1H26zM28 6h1v1H28zM30 6h1v1H30zM32 6h1v1H32zM34 6h3v1H34zM4 7h1v1H4zM6 7h3v1H6zM10 7h1v1H10zM12 7h1v1H12zM14 7h1v1H14zM16 7h1v1H16zM18 7h1v1H18zM20 7h1v1H20zM22 7h1v1H22zM24 7h1v1H24zM26 7h1v1H26zM28 7h1v1H28zM30 7h1v1H30zM32 7h1v1H32zM34 7h3v1H34zM4 8h1v1H4zM6 8h3v1H6zM10 8h1v1H10zM12 8h1v1H12zM14 8h1v1H14zM16 8h1v1H16zM18 8h1v1H18zM20 8h1v1H20zM22 8h1v1H22zM24 8h1v1H24zM26 8h1v1H26zM28 8h1v1H28zM30 8h1v1H30zM32 8h1v1H32zM34 8h3v1H34zM4 9h1v1H4zM6 9h3v1H6zM10 9h1v1H10zM12 9h1v1H12zM14 9h1v1H14zM16 9h1v1H16zM18 9h1v1H18zM20 9h1v1H20zM22 9h1v1H22zM24 9h1v1H24zM26 9h1v1H26zM28 9h1v1H28zM30 9h1v1H30zM32 9h1v1H32zM34 9h3v1H34zM4 10h7v1H4zM12 10h1v1H12zM14 10h1v1H14zM16 10h1v1H16zM18 10h1v1H18zM20 10h1v1H20zM22 10h1v1H22zM24 10h1v1H24zM26 10h1v1H26zM28 10h1v1H28zM30 10h1v1H30zM32 10h1v1H32zM34 10h3v1H34z";

function PortfolioQr({ className = "" }) {
  return <svg className={className} viewBox="0 0 41 41" role="img" aria-label="Scan to open portfolio" shapeRendering="crispEdges"><rect width="41" height="41" fill="#fff" /><path d={portfolioQrPath} fill="#000" /></svg>;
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
