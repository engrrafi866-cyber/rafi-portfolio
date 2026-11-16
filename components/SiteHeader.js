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
  return <svg className={className} viewBox="0 0 37 37" role="img" aria-label="Scan to open portfolio" shapeRendering="crispEdges"><rect width="37" height="37" fill="#fff" /><path d="M4 4h7v1H4zM13 4h3v1H13zM18 4h1v1H18zM20 4h4v1H20zM26 4h7v1H26zM4 5h1v1H4zM10 5h1v1H10zM12 5h2v1H12zM18 5h3v1H18zM24 5h1v1H24zM26 5h1v1H26zM32 5h1v1H32zM4 6h1v1H4zM6 6h3v1H6zM10 6h1v1H10zM13 6h1v1H13zM16 6h1v1H16zM18 6h3v1H18zM23 6h2v1H23zM26 6h1v1H26zM28 6h3v1H28zM32 6h1v1H32zM4 7h1v1H4zM6 7h3v1H6zM10 7h1v1H10zM12 7h1v1H12zM14 7h1v1H14zM16 7h3v1H16zM21 7h1v1H21zM23 7h1v1H23zM26 7h1v1H26zM28 7h3v1H28zM32 7h1v1H32zM4 8h1v1H4zM6 8h3v1H6zM10 8h1v1H10zM13 8h3v1H13zM17 8h1v1H17zM23 8h2v1H23zM26 8h1v1H26zM28 8h3v1H28zM32 8h1v1H32zM4 9h1v1H4zM10 9h1v1H10zM12 9h2v1H12zM16 9h1v1H16zM18 9h2v1H18zM21 9h2v1H21zM24 9h1v1H24zM26 9h1v1H26zM32 9h1v1H32zM4 10h7v1H4zM12 10h1v1H12zM14 10h1v1H14zM16 10h1v1H16zM18 10h1v1H18zM20 10h1v1H20zM22 10h1v1H22zM24 10h1v1H24zM26 10h7v1H26zM13 11h1v1H13zM15 11h1v1H15zM19 11h2v1H19zM22 11h1v1H22zM4 12h5v1H4zM10 12h3v1H10zM15 12h5v1H15zM21 12h1v1H21zM23 12h1v1H23zM25 12h1v1H25zM27 12h1v1H27zM29 12h1v1H29zM31 12h1v1H31zM5 13h2v1H5zM9 13h1v1H9zM12 13h1v1H12zM15 13h3v1H15zM20 13h1v1H20zM22 13h5v1H22zM28 13h1v1H28zM32 13h1v1H32zM5 14h1v1H5zM7 14h1v1H7zM10 14h1v1H10zM14 14h1v1H14zM16 14h1v1H16zM18 14h3v1H18zM22 14h1v1H22zM26 14h3v1H26zM5 15h1v1H5zM7 15h2v1H7zM11 15h1v1H11zM13 15h2v1H13zM19 15h2v1H19zM24 15h1v1H24zM29 15h1v1H29zM31 15h1v1H31zM4 16h1v1H4zM7 16h5v1H7zM13 16h1v1H13zM15 16h5v1H15zM21 16h1v1H21zM23 16h1v1H23zM29 16h2v1H29zM4 17h1v1H4zM6 17h2v1H6zM15 17h1v1H15zM20 17h1v1H20zM22 17h3v1H22zM26 17h3v1H26zM32 17h1v1H32zM4 18h1v1H4zM6 18h1v1H6zM8 18h3v1H8zM13 18h1v1H13zM19 18h3v1H19zM24 18h2v1H24zM29 18h2v1H29zM4 19h6v1H4zM18 19h3v1H18zM22 19h4v1H22zM27 19h2v1H27zM31 19h1v1H31zM6 20h1v1H6zM10 20h1v1H10zM12 20h3v1H12zM16 20h3v1H16zM21 20h1v1H21zM23 20h1v1H23zM29 20h2v1H29zM4 21h2v1H4zM8 21h1v1H8zM11 21h1v1H11zM13 21h1v1H13zM15 21h1v1H15zM18 21h1v1H18zM20 21h9v1H20zM30 21h1v1H30zM32 21h1v1H32zM4 22h1v1H4zM6 22h1v1H6zM8 22h1v1H8zM10 22h3v1H10zM14 22h1v1H14zM17 22h1v1H17zM19 22h2v1H19zM22 22h1v1H22zM26 22h3v1H26zM30 22h1v1H30zM4 23h1v1H4zM6 23h2v1H6zM11 23h2v1H11zM15 23h2v1H15zM18 23h3v1H18zM23 23h2v1H23zM26 23h1v1H26zM28 23h1v1H28zM31 23h1v1H31zM4 24h1v1H4zM7 24h1v1H7zM10 24h3v1H10zM16 24h2v1H16zM21 24h2v1H21zM24 24h5v1H24zM30 24h3v1H30zM12 25h1v1H12zM14 25h2v1H14zM17 25h1v1H17zM20 25h3v1H20zM24 25h1v1H24zM28 25h5v1H28zM4 26h7v1H4zM12 26h1v1H12zM14 26h1v1H14zM16 26h5v1H16zM23 26h2v1H23zM26 26h1v1H26zM28 26h3v1H28zM4 27h1v1H4zM10 27h1v1H10zM13 27h1v1H13zM15 27h2v1H15zM19 27h1v1H19zM23 27h2v1H23zM28 27h1v1H28zM4 28h1v1H4zM6 28h3v1H6zM10 28h1v1H10zM12 28h3v1H12zM17 28h3v1H17zM21 28h1v1H21zM24 28h5v1H24zM30 28h1v1H30zM4 29h1v1H4zM6 29h3v1H6zM10 29h1v1H10zM12 29h1v1H12zM15 29h1v1H15zM18 29h1v1H18zM20 29h1v1H20zM22 29h1v1H22zM29 29h2v1H29zM32 29h1v1H32zM4 30h1v1H4zM6 30h3v1H6zM10 30h1v1H10zM12 30h1v1H12zM14 30h1v1H14zM17 30h3v1H17zM22 30h2v1H22zM26 30h6v1H26zM4 31h1v1H4zM10 31h1v1H10zM12 31h3v1H12zM19 31h1v1H19zM23 31h3v1H23zM29 31h1v1H29zM31 31h1v1H31zM4 32h7v1H4zM12 32h3v1H12zM16 32h3v1H16zM21 32h1v1H21zM23 32h1v1H23zM25 32h2v1H25zM28 32h3v1H28z" fill="#000" /></svg>;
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
