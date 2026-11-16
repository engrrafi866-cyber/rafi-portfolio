export default function NoticeBar() {
  return (
    <aside className="site-notice-bar" aria-label="Website notice">
      <span className="site-notice-label">NOTICE</span>
      <div className="site-notice-content">
        <p>
          নর্থ বেঙ্গল ইন্টারন্যাশনাল ইউনিভার্সিটি (NBIU)-তে Spring 2027 সেশনে
          ভর্তি চলছে। স্নাতক পর্যায়ের শিক্ষার্থীদের জন্য SSC ও HSC পরীক্ষার
          ফলাফলের ভিত্তিতে দুই সেমিস্টার পর্যন্ত সর্বোচ্চ ১০০% টিউশন ফি
          মওকুফের সুযোগ রয়েছে।
        </p>
        <div className="site-notice-links">
          <a href="https://www.nbiu.edu.bd/" target="_blank" rel="noopener noreferrer">
            বিস্তারিত ও ভর্তি তথ্য
          </a>
          <span className="notice-separator">|</span>
          <a href="https://www.facebook.com/share/p/1RHCAzKZyH/" target="_blank" rel="noopener noreferrer">
            বিশেষ OFFER দেখুন
          </a>
        </div>
      </div>
    </aside>
  );
}
