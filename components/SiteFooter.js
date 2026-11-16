export default function SiteFooter() {
  const year = new Date().getFullYear();
  const portfolioUrl = "https://rafi-portfolio-rafi-ahammed-ullas.vercel.app";
  const qrUrl = "https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=8&data=https%3A%2F%2Frafi-portfolio-rafi-ahammed-ullas.vercel.app";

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
          <img src={qrUrl} alt="Scan QR code to visit Rafi's portfolio" width="76" height="76" loading="lazy" />
          <span>SCAN PORTFOLIO</span>
        </a>
      </div>
    </footer>
  );
}
