const notice = {
  label: "NOTICE",
  message: "গুরুত্বপূর্ণ ঘোষণা, নতুন আপডেট ও প্রয়োজনীয় তথ্য এখানে প্রকাশ করা হবে।"
};

export default function NoticeBar() {
  return (
    <aside className="site-notice-bar" aria-label="Website notice">
      <span className="site-notice-label">{notice.label}</span>
      <p>{notice.message}</p>
    </aside>
  );
}
