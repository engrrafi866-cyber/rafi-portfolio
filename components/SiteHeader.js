import Link from "next/link";
import Image from "next/image";
import SocialLinks from "./SocialLinks";
import BangladeshClock from "./BangladeshClock";
import HoverDetails from "./HoverDetails";
import WhatsAppIcon from "./WhatsAppIcon";

const assetPrefix = process.env.GITHUB_PAGES === "true" ? (process.env.PAGES_BASE_PATH || "/rafi-portfolio") : "";

const noticeText = "NBIU Spring 2027 admission is open · Undergraduates may receive up to 100% tuition fee waiver for two semesters based on SSC & HSC results.";
const admissionHref = "https://www.nbiu.edu.bd/prospectivestudents/admission-form.html";
const contactHref = "https://wa.me/8801708341448";

const links = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/#education", label: "Education" },
  { href: "/skills/", label: "Skills" },
  { href: "/projects/", label: "Projects" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/cv-resume/", label: "CV / Resume" },
  { href: "/contact/", label: "Contact" }
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Rafi Ahammed Ullas home">
          <span className="brand-mark" aria-hidden="true"><Image src={`${assetPrefix}/cv-profile-photo.jpg`} alt="" width={44} height={44} sizes="44px" priority /></span>
          <span className="brand-copy">
            <span className="brand-name">Rafi Ahammed Ullas</span>
            <small>Portfolio · Rajshahi, Bangladesh</small>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Desktop navigation">
          {links.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}
        </nav>
        <HoverDetails className="main-menu" name="header-menu">
          <summary>Menu</summary>
          <nav className="menu-popover" aria-label="Main navigation">
            {links.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}
          </nav>
        </HoverDetails>
        <HoverDetails className="mobile-site-menu" data-mobile-menu>
          <summary>Menu</summary>
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {links.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}
          </nav>
        </HoverDetails>
        <HoverDetails className="social-menu">
          <summary>Social</summary>
          <div className="social-popover">
            <SocialLinks className="header-social-links" />
          </div>
        </HoverDetails>
        <div className="header-clock">
          <span>Bangladesh date &amp; time</span>
          <BangladeshClock />
        </div>
      </div>
      <div className="header-notice" role="region" aria-label="Portfolio notice">
        <span className="header-notice-label">Notice</span>
        <div className="notice-window">
          <div className="notice-track">
            {Array.from({ length: 2 }, (_, index) => (
              <a
                aria-hidden={index !== 0}
                href={admissionHref}
                key={index}
                rel="noreferrer"
                tabIndex={index === 0 ? undefined : -1}
                target="_blank"
              >{noticeText}</a>
            ))}
          </div>
        </div>
        <a className="header-notice-contact" href={contactHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Rafi at 01708341448"><WhatsAppIcon size={15} /><span>WhatsApp</span></a>
      </div>
    </header>
  );
}
