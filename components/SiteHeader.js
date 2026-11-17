import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/skills/", label: "Skills" },
  { href: "/projects/", label: "Projects" },
  { href: "/cv-resume/", label: "CV / Resume" },
  { href: "/contact/", label: "Contact" },
  { href: "/school-management/", label: "SCCANGPS" }
];

const socialLinks = [
  { href: "https://www.facebook.com/rafiahammed66", label: "Facebook", mark: "f" },
  { href: "https://www.linkedin.com/in/rafi-ahammed-ullas-ab794a434/", label: "LinkedIn", mark: "in" },
  { href: "https://www.youtube.com/@rs-866", label: "YouTube", mark: "▶" }
];

function PortfolioQr({ className = "" }) {
 return <svg className={className} viewBox="0 0 49 49" role="img" aria-label="Scan to open portfolio" shapeRendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect width="49" height="49" fill="#fff"/><path d="M4 4h7v1H4zM15 4h2v1H15zM18 4h3v1H18zM22 4h2v1H22zM26 4h2v1H26zM30 4h5v1H30zM38 4h7v1H38zM4 5h1v1H4zM10 5h1v1H10zM12 5h4v1H12zM17 5h1v1H17zM22 5h3v1H22zM26 5h3v1H26zM33 5h1v1H33zM35 5h2v1H35zM38 5h1v1H38zM44 5h1v1H44zM4 6h1v1H4zM6 6h3v1H6zM10 6h1v1H10zM13 6h1v1H13zM17 6h2v1H17zM22 6h4v1H22zM27 6h3v1H27zM33 6h2v1H33zM36 6h1v1H36zM38 6h1v1H38zM40 6h3v1H40zM44 6h1v1H44zM4 7h1v1H4zM6 7h3v1H6zM10 7h1v1H10zM14 7h1v1H14zM18 7h1v1H18zM25 7h1v1H25zM27 7h2v1H27zM30 7h4v1H30zM35 7h2v1H35zM38 7h1v1H38zM40 7h3v1H40zM44 7h1v1H44zM4 8h1v1H4zM6 8h3v1H6zM10 8h1v1H10zM13 8h1v1H13zM18 8h4v1H18zM23 8h1v1H23zM25 8h1v1H25zM28 8h1v1H28zM30 8h3v1H30zM34 8h1v1H34zM38 8h1v1H38zM40 8h3v1H40zM44 8h1v1H44zM4 9h1v1H4zM10 9h1v1H10zM12 9h7v1H12zM20 9h5v1H20zM27 9h2v1H27zM30 9h1v1H30zM32 9h4v1H32zM38 9h1v1H38zM44 9h1v1H44zM4 10h7v1H4zM12 10h1v1H12zM14 10h1v1H14zM16 10h1v1H16zM18 10h1v1H18zM20 10h1v1H20zM22 10h1v1H22zM24 10h1v1H24zM26 10h1v1H26zM28 10h1v1H28zM30 10h1v1H30zM32 10h1v1H32zM34 10h1v1H34zM36 10h1v1H36zM38 10h7v1H38zM12 11h3v1H12zM16 11h2v1H16zM21 11h2v1H21zM28 11h2v1H28zM31 11h1v1H31zM33 11h1v1H33zM36 11h1v1H36zM8 12h4v1H8zM14 12h1v1H14zM16 12h4v1H16zM23 12h1v1H23zM25 12h1v1H25zM27 12h1v1H27zM30 12h4v1H30zM38 12h2v1H38zM43 12h1v1H43zM5 13h2v1H5zM8 13h1v1H8zM12 13h1v1H12zM15 13h1v1H15zM17 13h1v1H17zM19 13h3v1H19zM24 13h1v1H24zM26 13h2v1H26zM30 13h3v1H30zM34 13h1v1H34zM38 13h4v1H38zM44 13h1v1H44zM6 14h1v1H6zM10 14h3v1H10zM19 14h1v1H19zM23 14h4v1H23zM30 14h2v1H30zM36 14h1v1H36zM44 14h1v1H44zM5 15h5v1H5zM11 15h3v1H11zM18 15h2v1H18zM21 15h1v1H21zM24 15h3v1H24zM31 15h1v1H31zM33 15h1v1H33zM35 15h3v1H35zM41 15h1v1H41zM43 15h1v1H43zM4 16h1v1H4zM8 16h1v1H8zM10 16h2v1H10zM13 16h1v1H13zM15 16h3v1H15zM19 16h3v1H19zM23 16h3v1H23zM28 16h2v1H28zM31 16h3v1H31zM36 16h2v1H36zM6 17h1v1H6zM9 17h1v1H9zM11 17h3v1H11zM16 17h1v1H16zM24 17h1v1H24zM27 17h2v1H27zM33 17h2v1H33zM36 17h1v1H36zM38 17h5v1H38zM44 17h1v1H44zM4 18h1v1H4zM6 18h1v1H6zM9 18h4v1H9zM14 18h2v1H14zM18 18h2v1H18zM21 18h6v1H21zM29 18h1v1H29zM31 18h1v1H31zM33 18h2v1H33zM37 18h2v1H37zM40 18h1v1H40zM42 18h1v1H42zM44 18h1v1H44zM5 19h1v1H5zM11 19h2v1H11zM15 19h1v1H15zM17 19h1v1H17zM19 19h1v1H19zM21 19h3v1H21zM27 19h3v1H27zM31 19h3v1H31zM40 19h2v1H40zM43 19h2v1H43zM4 20h2v1H4zM7 20h2v1H7zM10 20h1v1H10zM13 20h1v1H13zM15 20h1v1H15zM17 20h3v1H17zM21 20h1v1H21zM23 20h2v1H23zM26 20h3v1H26zM32 20h2v1H32zM35 20h2v1H35zM39 20h1v1H39zM44 20h1v1H44zM4 21h1v1H4zM6 21h2v1H6zM15 21h1v1H15zM18 21h4v1H18zM25 21h1v1H25zM27 21h1v1H27zM29 21h6v1H29zM37 21h8v1H37zM4 22h3v1H4zM10 22h1v1H10zM13 22h3v1H13zM17 22h1v1H17zM22 22h6v1H22zM29 22h1v1H29zM31 22h2v1H31zM34 22h1v1H34zM36 22h1v1H36zM39 22h1v1H39zM41 22h1v1H41zM44 22h1v1H44zM7 23h3v1H7zM13 23h1v1H13zM15 23h2v1H15zM18 23h1v1H18zM21 23h3v1H21zM25 23h1v1H25zM29 23h1v1H29zM36 23h4v1H36zM41 23h1v1H41zM4 24h1v1H4zM6 24h2v1H6zM10 24h2v1H10zM13 24h1v1H13zM19 24h2v1H19zM26 24h1v1H26zM29 24h1v1H29zM31 24h1v1H31zM35 24h3v1H35zM41 24h1v1H41zM43 24h2v1H43zM4 25h3v1H4zM9 25h1v1H9zM11 25h1v1H11zM13 25h5v1H13zM24 25h2v1H24zM27 25h1v1H27zM31 25h1v1H31zM34 25h1v1H34zM36 25h1v1H36zM38 25h1v1H38zM40 25h3v1H40zM44 25h1v1H44zM5 26h1v1H5zM7 26h2v1H7zM10 26h2v1H10zM14 26h2v1H14zM18 26h2v1H18zM22 26h1v1H22zM25 26h1v1H25zM27 26h2v1H27zM30 26h2v1H30zM33 26h1v1H33zM36 26h1v1H36zM38 26h2v1H38zM41 26h2v1H41zM44 26h1v1H44zM4 27h1v1H4zM6 27h3v1H6zM12 27h1v1H12zM16 27h1v1H16zM18 27h2v1H18zM21 27h3v1H21zM25 27h1v1H25zM27 27h1v1H27zM29 27h1v1H29zM31 27h8v1H31zM40 27h2v1H40zM44 27h1v1H44zM5 28h2v1H5zM9 28h2v1H9zM14 28h6v1H14zM25 28h1v1H25zM30 28h2v1H30zM33 28h1v1H33zM36 28h1v1H36zM41 28h1v1H41zM43 28h1v1H43zM4 29h3v1H4zM8 29h2v1H8zM11 29h1v1H11zM13 29h1v1H13zM16 29h1v1H16zM20 29h1v1H20zM23 29h1v1H23zM29 29h3v1H29zM34 29h1v1H34zM36 29h1v1H36zM38 29h3v1H38zM42 29h3v1H42zM6 30h1v1H6zM8 30h1v1H8zM10 30h2v1H10zM13 30h1v1H13zM21 30h2v1H21zM24 30h3v1H24zM28 30h1v1H28zM31 30h1v1H31zM33 30h1v1H33zM36 30h3v1H36zM44 30h1v1H44zM5 31h1v1H5zM7 31h3v1H7zM11 31h3v1H11zM16 31h1v1H16zM18 31h2v1H18zM21 31h4v1H21zM29 31h1v1H29zM31 31h6v1H31zM38 31h1v1H38zM40 31h2v1H40zM44 31h1v1H44zM4 32h1v1H4zM6 32h6v1H6zM13 32h3v1H13zM17 32h4v1H17zM22 32h2v1H22zM26 32h1v1H26zM29 32h3v1H29zM33 32h1v1H33zM37 32h1v1H37zM43 32h1v1H43zM4 33h1v1H4zM6 33h1v1H6zM9 33h1v1H9zM12 33h2v1H12zM16 33h2v1H16zM23 33h1v1H23zM25 33h4v1H25zM30 33h1v1H30zM32 33h1v1H32zM34 33h1v1H34zM37 33h4v1H37zM42 33h1v1H42zM44 33h1v1H44zM6 34h6v1H6zM13 34h1v1H13zM17 34h3v1H17zM22 34h4v1H22zM27 34h4v1H27zM32 34h2v1H32zM37 34h1v1H37zM39 34h2v1H39zM44 34h1v1H44zM7 35h3v1H7zM11 35h1v1H11zM19 35h1v1H19zM21 35h1v1H21zM27 35h2v1H27zM33 35h2v1H33zM37 35h1v1H37zM41 35h1v1H41zM44 35h1v1H44zM4 36h2v1H4zM10 36h1v1H10zM12 36h1v1H12zM15 36h1v1H15zM17 36h2v1H17zM20 36h1v1H20zM22 36h3v1H22zM26 36h3v1H26zM31 36h1v1H31zM33 36h1v1H33zM35 36h7v1H35zM12 37h3v1H12zM16 37h1v1H16zM21 37h4v1H21zM29 37h3v1H29zM36 37h1v1H36zM40 37h1v1H40zM44 37h1v1H44zM4 38h7v1H4zM12 38h1v1H12zM15 38h3v1H15zM19 38h1v1H19zM22 38h2v1H22zM25 38h4v1H25zM30 38h2v1H30zM33 38h1v1H33zM35 38h2v1H35zM38 38h1v1H38zM40 38h2v1H40zM44 38h1v1H44zM4 39h1v1H4zM10 39h1v1H10zM12 39h3v1H12zM17 39h1v1H17zM19 39h8v1H19zM28 39h1v1H28zM30 39h1v1H30zM32 39h5v1H32zM40 39h2v1H40zM43 39h2v1H43zM4 40h1v1H4zM6 40h3v1H6zM10 40h1v1H10zM12 40h3v1H12zM16 40h1v1H16zM18 40h1v1H18zM21 40h3v1H21zM28 40h1v1H28zM30 40h1v1H30zM34 40h8v1H34zM4 41h1v1H4zM6 41h3v1H6zM10 41h1v1H10zM13 41h4v1H13zM19 41h3v1H19zM24 41h2v1H24zM27 41h2v1H27zM30 41h3v1H30zM36 41h1v1H36zM39 41h1v1H39zM42 41h3v1H42zM4 42h1v1H4zM6 42h3v1H6zM10 42h1v1H10zM14 42h1v1H14zM16 42h1v1H16zM18 42h1v1H18zM20 42h1v1H20zM24 42h1v1H24zM26 42h7v1H26zM34 42h4v1H34zM41 42h1v1H41zM43 42h2v1H43zM4 43h1v1H4zM10 43h1v1H10zM15 43h1v1H15zM17 43h1v1H17zM19 43h2v1H19zM23 43h1v1H23zM25 43h1v1H25zM30 43h1v1H30zM33 43h1v1H33zM36 43h2v1H36zM39 43h1v1H39zM41 43h1v1H41zM43 43h2v1H43zM4 44h7v1H4zM13 44h2v1H13zM16 44h3v1H16zM20 44h2v1H20zM23 44h1v1H23zM27 44h2v1H27zM30 44h1v1H30zM33 44h1v1H33zM36 44h2v1H36zM39 44h3v1H39zM43 44h1v1H43z" fill="#000"/></svg>;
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
          <span className="brand-copy"><span className="brand-name">RAFI AHAMMED ULLAS</span><small>BSc In Engineering</small><small>Computer Science &amp; Engineering - CSE</small></span>
        </Link>
        <div className="header-nav-group">
          <nav className="main-nav" aria-label="Main navigation">
            {links.map((link) => (
              <Link href={link.href} key={link.href}>{link.label}</Link>
            ))}
          </nav>
        </div>
        <div className="header-clock" aria-label="Bangladesh date, time and Rajshahi weather">
          <strong data-bangladesh-date>Loading…</strong>
          <time data-bangladesh-clock>--:-- --</time>
          <span className="header-weather" data-weather-summary aria-label="Rajshahi weather" title="Rajshahi weather">—°C</span>
          <nav className="header-socials" aria-label="Social media">
            {socialLinks.map((link) => (
              <a
                className={`header-social-icon header-social-${link.label.toLowerCase()}`}
                href={link.href}
                key={link.label}
                aria-label={link.label}
                title={link.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label === "Facebook" ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.6 1.6-1.6h1.7V3.5c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.2H7.3V13h2.8v8h3.4Z" fill="currentColor"/></svg>
                ) : link.label === "LinkedIn" ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 8.4a1.9 1.9 0 1 0 0-3.8 1.9 1.9 0 0 0 0 3.8ZM4.9 10h3.2v9.5H4.9V10Zm5.1 0h3.1v1.3h.1a3.4 3.4 0 0 1 3.1-1.7c3.3 0 3.9 2.1 3.9 4.8v5.1H17v-4.5c0-1.1 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5v4.6H10V10Z" fill="currentColor"/></svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 7.1a2.8 2.8 0 0 0-2-2C17.9 4.6 12 4.6 12 4.6s-5.9 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.9 2.8 2.8 0 0 0 2 2c1.7.5 7.6.5 7.6.5s5.9 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.9ZM10 15.5v-7l6 3.5-6 3.5Z" fill="currentColor"/></svg>
                )}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
