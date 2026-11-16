export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-inner footer-inner-simple">
        <p className="footer-notice">
          এই ওয়েবসাইটে আমার পরিচিতি, শিক্ষা, দক্ষতা ও কাজের নমুনা তুলে ধরা হয়েছে। কোনো তথ্য সংশোধনের প্রয়োজন হলে যোগাযোগ করুন।
        </p>
        <div className="footer-divider" aria-hidden="true" />
        <p className="footer-welcome">
          <strong>© {year} Rafi Ahammed Ullas</strong>
        </p>
        <nav className="footer-social-menu" aria-label="Social media">
          <a href="https://www.facebook.com/rafiahammed66" target="_blank" rel="noopener noreferrer">
            @ Facebook
          </a>
        </nav>
      </div>
    </footer>
  );
}
