import Link from "next/link";
import SocialLinks from "./SocialLinks";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <p className="eyebrow">Rafi Ahammed Ullas</p>
            <p className="footer-summary">Computer Operator and Computer Science &amp; Engineering student based in Rajshahi, Bangladesh.</p>
            <SocialLinks className="footer-socials" />
          </div>
          <div>
            <p className="footer-heading">Explore</p>
            <nav className="footer-nav" aria-label="Footer navigation">
              <Link href="/about/">About</Link>
              <Link href="/skills/">Skills</Link>
              <Link href="/projects/">Projects</Link>
              <Link href="/cv-resume/">CV / Resume</Link>
              <Link href="/contact/">Contact</Link>
            </nav>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© <span data-current-year>2026</span> Rafi Ahammed Ullas</p>
          <p>Made in Rajshahi, Bangladesh</p>
        </div>
      </div>
    </footer>
  );
}
