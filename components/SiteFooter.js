import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link className="footer-site-title" href="/">Rafi Ahammed Ullas</Link>
          <p>Personal website · Computer Science &amp; Engineering · Design · Journeys</p>
        </div>
        <div className="footer-navigation">
          <nav aria-label="Footer navigation">
            <Link href="/">Home</Link><span>·</span>
            <Link href="/about/">About</Link><span>·</span>
            <Link href="/skills/">Skills</Link><span>·</span>
            <Link href="/projects/">Portfolio</Link><span>·</span>
            <Link href="/cv-resume/">CV / Resume</Link><span>·</span>
            <Link href="/contact/">Contact</Link>
          </nav>
          <p className="footer-copyright">© Rafi Ahammed Ullas</p>
        </div>
      </div>
    </footer>
  );
}
