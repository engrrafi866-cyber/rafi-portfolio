import Link from "next/link";

const menuGroups = [
  {
    title: "Portfolio",
    items: [
      { href: "/", label: "Home", detail: "Main portfolio page" },
      { href: "/about/", label: "About Me", detail: "Background and interests" },
      { href: "/skills/", label: "Skills", detail: "Technical and digital skills" },
      { href: "/projects/", label: "Projects", detail: "Academic and personal work" },
      { href: "/gallery/", label: "Gallery", detail: "Photos and memories" },
      { href: "/cv-resume/", label: "CV / Resume", detail: "Education and experience" },
      { href: "/contact/", label: "Contact", detail: "Social and professional profiles" }
    ]
  },
  {
    title: "Coming next",
    items: [
      { href: "/school-management/", label: "School Management System", detail: "Planned module — development not started", planned: true }
    ]
  }
];

export default function SiteDirectoryMenu() {
  return (
    <section className="site-directory-wrap" aria-label="Website menu">
      <details className="site-directory">
        <summary>
          <span className="site-directory-brand">RAFI AHAMMED ULLAS</span>
          <span className="site-directory-hint">Website menu</span>
          <span className="site-directory-toggle" aria-hidden="true">＋</span>
        </summary>
        <div className="site-directory-panel">
          {menuGroups.map((group) => (
            <section className="site-directory-group" key={group.title}>
              <h2>{group.title}</h2>
              <div className="site-directory-grid">
                {group.items.map((item) => (
                  <Link
                    className={item.planned ? "site-directory-item is-planned" : "site-directory-item"}
                    href={item.href}
                    key={item.href}
                  >
                    <strong>{item.label}</strong>
                    <span>{item.detail}</span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
          <p className="site-directory-note">Public visitors can browse the portfolio. Private administration remains separate from this menu.</p>
        </div>
      </details>
      <style>{`
        .site-directory-wrap{width:min(1120px,calc(100% - 48px));margin:0 auto 12px}
        .site-directory{position:relative;z-index:20;border:1px solid rgba(75,217,159,.35);border-radius:14px;background:#232a28;color:#f4f7f6}
        .site-directory>summary{display:flex;align-items:center;gap:14px;padding:14px 18px;cursor:pointer;list-style:none}
        .site-directory>summary::-webkit-details-marker{display:none}
        .site-directory-brand{font-weight:800;letter-spacing:.055em}
        .site-directory-hint{color:#aeb4b8;font-size:.85rem}
        .site-directory-toggle{margin-left:auto;color:#4bd99f;font-size:1.3rem}
        .site-directory[open] .site-directory-toggle{transform:rotate(45deg)}
        .site-directory-panel{padding:4px 18px 18px;border-top:1px solid #3a4442}
        .site-directory-group{margin-top:14px}
        .site-directory-group h2{margin:0 0 10px;color:#4bd99f;font-size:.82rem;letter-spacing:.1em;text-transform:uppercase}
        .site-directory-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
        .site-directory-item{display:grid;gap:3px;padding:12px;border:1px solid rgba(255,255,255,.08);border-radius:10px;background:#2d3135;color:#f4f7f6}
        .site-directory-item:hover{border-color:#4bd99f;color:#fff}
        .site-directory-item strong{font-size:.92rem}
        .site-directory-item span{color:#aeb4b8;font-size:.78rem;line-height:1.4}
        .site-directory-item.is-planned{border-style:dashed}
        .site-directory-note{margin:14px 0 0;color:#aeb4b8;font-size:.8rem}
        @media(max-width:700px){.site-directory-wrap{width:calc(100% - 32px)}.site-directory>summary{gap:8px;padding:12px}.site-directory-brand{font-size:.86rem}.site-directory-hint{font-size:.75rem}.site-directory-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:420px){.site-directory-grid{grid-template-columns:1fr}}
      `}</style>
    </section>
  );
}
