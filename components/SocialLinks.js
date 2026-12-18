export function SocialIcon({ name, branded = false }) {
  const common = {
    viewBox: "0 0 24 24",
    width: 17,
    height: 17,
    fill: "none",
    focusable: "false",
    "aria-hidden": true
  };

  if (name === "facebook") {
    return <svg {...common}>{branded && <circle cx="12" cy="12" r="11" fill="#0866ff" />}<path fill={branded ? "#fff" : "currentColor"} transform={branded ? "translate(.5 0)" : undefined} d="M13.2 21v-8.2H16l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2H6.6v3.2h2.9V21z" /></svg>;
  }

  if (name === "linkedin") {
    return <svg {...common}>{branded && <rect x="1" y="1" width="22" height="22" rx="3" fill="#0a66c2" />}<path fill={branded ? "#fff" : "currentColor"} transform={branded ? "translate(2 2.5) scale(.8)" : undefined} d="M5.1 8.8h3.2V20H5.1zM6.7 4a1.9 1.9 0 1 0 0 3.8A1.9 1.9 0 0 0 6.7 4M10.6 8.8h3.1v1.5c.6-1 1.6-1.8 3.4-1.8 3.2 0 3.8 2.1 3.8 4.9V20h-3.2v-6.1c0-1.4 0-3.2-1.9-3.2s-2.2 1.5-2.2 3.1V20h-3.1z" /></svg>;
  }

  if (name === "behance") {
    return <svg {...common}>{branded && <rect x="1" y="2" width="22" height="20" rx="4" fill="#1769ff" />}<g fill={branded ? "#fff" : "currentColor"} transform={branded ? "translate(2.4 2.4) scale(.8)" : undefined}><path fillRule="evenodd" d="M2 5h5.2c2.6 0 4 1.2 4 3.3 0 1.3-.6 2.3-1.7 2.8 1.6.4 2.5 1.6 2.5 3.3 0 2.5-1.8 3.9-4.6 3.9H2Zm2.7 2.2v3h2.2c1.1 0 1.7-.5 1.7-1.5s-.6-1.5-1.7-1.5Zm0 5.1v3.7h2.5c1.3 0 2-.6 2-1.8s-.7-1.9-2-1.9Z" /><path d="M14.8 5.7H21v1.6h-6.2Zm3.1 2.9c2.8 0 4.5 2.1 4.5 5.1v.7h-6.8c.2 1.3 1 2.1 2.5 2.1 1 0 1.7-.4 2-1.1h2.1c-.5 1.9-2 3.1-4.3 3.1-2.8 0-4.7-2-4.7-4.9s1.9-5 4.7-5Zm0 1.9c-1.2 0-1.9.6-2.2 2h4.3c-.1-1.2-.9-2-2.1-2Z" /></g></svg>;
  }

  if (name === "email") {
    return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" /><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  }

  if (name === "youtube") {
    return <svg {...common}>{branded && <path fill="#fff" d="M8 8h9v8H8z" />}<path fill={branded ? "#ff0033" : "currentColor"} fillRule="evenodd" d="M21.6 7.1a2.8 2.8 0 0 0-2-2C17.9 4.6 12 4.6 12 4.6s-5.9 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.9 2.8 2.8 0 0 0 2 2c1.7.5 7.6.5 7.6.5s5.9 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.9ZM10 9v6l5.2-3Z" /></svg>;
  }

  if (name === "whatsapp") {
    return <svg {...common}><g fill={branded ? "#25d366" : "currentColor"}><path d="M20.5 3.5A11.9 11.9 0 0 0 12 0 11.8 11.8 0 0 0 1.8 17.9L0 24l6.3-1.8A11.9 11.9 0 1 0 20.5 3.5Zm-8.5 17.8a9.4 9.4 0 0 1-4.8-1.3l-.3-.2-3.7 1.1 1.1-3.6-.2-.4a9.5 9.5 0 1 1 7.9 4.4Z" /><path d="M8.9 6.8c.2-.4.4-.5.8-.5h.7c.3 0 .5.2.6.5l.7 1.8c.1.3 0 .6-.2.8l-.7.7c.8 1.3 1.8 2.3 3.1 3.1l.7-.7c.2-.2.5-.3.8-.2l1.8.7c.3.1.5.3.5.6v.7c0 .4-.2.7-.6.9-1.1.5-2.7.2-4.9-.9-2.1-1.1-3.8-2.8-4.9-4.9-1.1-2.2-1.4-3.8-.9-4.9.1-.3.4-.6.8-.6Z" /></g></svg>;
  }

  return null;
}

const links = [
  { label: "Facebook", href: "https://www.facebook.com/rafiahammed66", icon: "facebook", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rafi-ahammed-ullas-ab794a434/", icon: "linkedin", external: true },
  { label: "Behance", href: "https://www.behance.net/rafi66", icon: "behance", external: true },
  { label: "Email", href: "mailto:engrrafi866@gmail.com", icon: "email", external: false },
  { label: "YouTube", href: "https://www.youtube.com/@rs-866", icon: "youtube", external: true },
  { label: "WhatsApp", href: "https://wa.me/8801708341448", icon: "whatsapp", external: true }
];

export default function SocialLinks({ className = "", branded = false }) {
  return (
    <div className={`social-links ${className}`.trim()} aria-label="Social media and contact links">
      {links.map((link) => (
        <a className="social-link" href={link.href} key={link.label} target={link.external ? "_blank" : undefined} rel={link.external ? "noopener noreferrer" : undefined} aria-label={link.label}>
          <span className={`social-icon social-icon-${link.icon}`} aria-hidden="true"><SocialIcon name={link.icon} branded={branded} /></span>
          <span>{link.label}</span>
        </a>
      ))}
    </div>
  );
}
