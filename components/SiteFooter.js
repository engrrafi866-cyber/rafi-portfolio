export default function SiteFooter() {
  const year = new Date().getFullYear();
  const portfolioUrl = "https://rafi-portfolio-rafi-ahammed-ullas.vercel.app";

  return (
    <footer className="site-footer">
      <div className="footer-inner footer-inner-simple">
        <p className="footer-notice">
          এই ওয়েবসাইটে আমার পরিচিতি, শিক্ষা, দক্ষতা ও কাজের নমুনা তুলে ধরা হয়েছে। কোনো তথ্য সংশোধনের প্রয়োজন হলে যোগাযোগ করুন।
        </p>
        <p className="footer-welcome">
          <strong>© {year} Rafi Ahammed Ullas</strong>
        </p>
        <nav className="footer-social-menu" aria-label="Social media">
          <a href="https://www.facebook.com/rafiahammed66" target="_blank" rel="noopener noreferrer">
            @ Facebook
          </a>
        </nav>
        <a className="footer-qr" href={portfolioUrl} target="_blank" rel="noopener noreferrer" aria-label="Open portfolio website">
          <img src="data:image/png;base64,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" alt="Scan QR code to visit Rafi's portfolio" width="76" height="76" loading="lazy" />
          <span>SCAN PORTFOLIO</span>
        </a>
      </div>
    </footer>
  );
}
