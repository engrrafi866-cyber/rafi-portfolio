export default function PageLayout({ eyebrow = "MY PORTFOLIO", title, intro, children }) {
  return (
    <div className="content-wrap">
      <header className="page-heading">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {intro ? <p className="page-intro">{intro}</p> : null}
      </header>
      <div className="page-content">{children}</div>
    </div>
  );
}
