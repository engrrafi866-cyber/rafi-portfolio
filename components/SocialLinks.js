const links = [
  { label: "Facebook", href: "https://www.facebook.com/rafiahammed66", mark: "f", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rafi-ahammed-ullas-ab794a434/", mark: "in", external: true },
  { label: "YouTube", href: "https://youtube.com/@rs-866", mark: "▶", external: true },
  { label: "Email", href: "mailto:engrrafi866@gmail.com", mark: "@", external: false }
];

export default function SocialLinks({ className = "" }) {
  return (
    <div className={`social-links ${className}`.trim()} aria-label="Social media and contact links">
      {links.map((link) => (
        <a
          className="social-link"
          href={link.href}
          key={link.label}
          target={link.external ? "_blank" : undefined}
          rel={link.external ? "noopener noreferrer" : undefined}
          aria-label={link.label}
        >
          <span className={`social-icon social-icon-${link.label.toLowerCase()}`} aria-hidden="true">
            {link.mark}
          </span>
          <span>{link.label}</span>
        </a>
      ))}
    </div>
  );
}
