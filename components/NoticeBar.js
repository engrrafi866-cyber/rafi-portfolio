export default function NoticeBar() {
  return (
    <aside className="site-notice-bar" aria-label="ওয়েবসাইটের বিজ্ঞপ্তি">
      <span className="site-notice-label">বিজ্ঞপ্তি</span>
      <div className="site-notice-content">
        <p>
          নর্থ বেঙ্গল ইন্টারন্যাশনাল ইউনিভার্সিটিতে (NBIU) স্প্রিং ২০২৭ সেমিস্টারে
          ভর্তি চলছে। স্নাতক পর্যায়ে ভর্তিচ্ছু শিক্ষার্থীরা এসএসসি ও এইচএসসি
          পরীক্ষার ফলাফলের ভিত্তিতে সর্বোচ্চ দুই সেমিস্টার পর্যন্ত ১০০% টিউশন
          ফি মওকুফের সুযোগ পেতে পারেন।
        </p>
        <div className="site-notice-links">
          <a href="https://www.nbiu.edu.bd/" target="_blank" rel="noopener noreferrer">
            ভর্তি-সংক্রান্ত বিস্তারিত তথ্য
          </a>
          <span className="notice-separator" aria-hidden="true">|</span>
          <a href="https://www.facebook.com/share/p/1RHCAzKZyH/" target="_blank" rel="noopener noreferrer">
            বিশেষ অফার দেখুন
          </a>
        </div>
      </div>
    </aside>
  );
}
