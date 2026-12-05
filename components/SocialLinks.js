function SocialIcon({ name }) {
  const common = {
    viewBox: "0 0 24 24",
    width: 16,
    height: 16,
    fill: "none",
    focusable: "false",
    "aria-hidden": true
  };

  if (name === "facebook") {
    return <svg {...common}><path fill="currentColor" d="M13.2 21v-8.2H16l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2H6.6v3.2h2.9V21z" /></svg>;
  }

  if (name === "linkedin") {
    return <svg {...common}><path fill="currentColor" d="M4.8 9.4h3.1V20H4.8zM6.35 4a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6M10.5 9.4h3v1.45c.55-.9 1.45-1.75 3.25-1.75 3.08 0 3.66 2.03 3.66 4.67V20h-3.13v-5.52c0-1.32-.03-3.01-1.83-3.01-1.83 0-2.11 1.43-2.11 2.92V20H10.5z" /></svg>;
  }

  if (name === "behance") {
    return <svg {...common}><text x="1" y="17.5" fill="currentColor" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="800">Bē</text></svg>;
  }

  if (name === "email") {
    return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" /><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  }

  if (name === "youtube") {
    return <svg viewBox="0 0 24 24" width="21" height="16" fill="none" focusable="false" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" /><path d="m10 8.5 6 3.5-6 3.5z" fill="white" /></svg>;
  }

  return null;
}

const links = [
  { label: "Facebook", href: "https://www.facebook.com/rafiahammed66", icon: "facebook", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rafi-ahammed-ullas-ab794a434/", icon: "linkedin", external: true },
  { label: "Behance", href: "https://www.behance.net/rafi66", icon: "behance", external: true },
  { label: "Email", href: "mailto:engrrafi866@gmail.com", icon: "email", external: false },
  { label: "YouTube", href: "https://www.youtube.com/@rs-866", icon: "youtube", external: true }
];

export default function SocialLinks({ className = "" }) {
  return (
    <div className={`social-links ${className}`.trim()} aria-label="Social media and contact links">
      {links.map((link) => (
        <a className="social-link" href={link.href} key={link.label} target={link.external ? "_blank" : undefined} rel={link.external ? "noopener noreferrer" : undefined} aria-label={link.label}>
          <span className={`social-icon social-icon-${link.icon}`} aria-hidden="true"><SocialIcon name={link.icon} /></span>
          <span>{link.label}</span>
        </a>
      ))}
    </div>
  );
}
