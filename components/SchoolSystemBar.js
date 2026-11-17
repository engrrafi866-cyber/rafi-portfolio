import Link from "next/link";

export default function SchoolSystemBar() {
  return (
    <nav className="sccangps-bar" aria-label="SCCANGPS school management menu">
      <div className="sccangps-bar-inner">
        <Link className="sccangps-brand" href="/school-management/" aria-label="SCCANGPS School Management System home">
          <span className="sccangps-mark" aria-hidden="true">S</span>
          <span className="sccangps-name">SCCANGPS</span>
          <span className="sccangps-caption">School Management</span>
        </Link>
        <Link className="sccangps-open" href="/school-management/">
          Open School Management <span aria-hidden="true">→</span>
        </Link>
      </div>
      <style>{`
        .sccangps-bar{width:100%;background:#102c46;border-bottom:3px solid #e4b94f;color:#fff}
        .sccangps-bar-inner{width:min(1240px,calc(100% - 40px));min-height:54px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:16px}
        .sccangps-brand{display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none;min-width:0}
        .sccangps-mark{width:30px;height:30px;display:grid;place-items:center;border:1px solid #e4b94f;border-radius:7px;color:#e4b94f;font-weight:900}
        .sccangps-name{font-weight:900;letter-spacing:.12em;font-size:.95rem}
        .sccangps-caption{padding-left:10px;border-left:1px solid rgba(255,255,255,.28);font-size:.78rem;color:#d4e0ea}
        .sccangps-open{color:#fff;text-decoration:none;font-size:.82rem;font-weight:700;padding:8px 12px;border:1px solid rgba(255,255,255,.35);border-radius:6px;white-space:nowrap}
        .sccangps-open:hover{background:#fff;color:#102c46}
        @media(max-width:520px){.sccangps-bar-inner{width:calc(100% - 24px);min-height:50px}.sccangps-caption{display:none}.sccangps-open{font-size:.72rem;padding:7px 9px}}
      `}</style>
    </nav>
  );
}
