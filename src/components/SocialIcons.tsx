import type { SocialLink } from "@/lib/site-config";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M7.8 3h8.4A4.8 4.8 0 0 1 21 7.8v8.4a4.8 4.8 0 0 1-4.8 4.8H7.8A4.8 4.8 0 0 1 3 16.2V7.8A4.8 4.8 0 0 1 7.8 3Zm0 1.8A3 3 0 0 0 4.8 7.8v8.4a3 3 0 0 0 3 3h8.4a3 3 0 0 0 3-3V7.8a3 3 0 0 0-3-3H7.8Zm9.15 1.35a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1ZM12 8.1A3.9 3.9 0 1 1 8.1 12 3.9 3.9 0 0 1 12 8.1Zm0 1.8A2.1 2.1 0 1 0 14.1 12 2.1 2.1 0 0 0 12 9.9Z"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M14.2 8.4V6.7c0-.7.5-1.2 1.3-1.2H17V3h-2.3C12.4 3 11 4.5 11 6.6v1.8H9v2.6h2V21h3.2v-10h2.3l.4-2.6h-2.7Z"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M6.4 9.2H3.7V20h2.7V9.2ZM5.05 4A1.55 1.55 0 1 0 5.06 7.1 1.55 1.55 0 0 0 5.05 4ZM20.3 13.3c0-2.5-1.3-4.3-3.9-4.3-1.3 0-2.3.6-2.8 1.5V9.2h-2.7c0 .8 0 10.8 0 10.8h2.7v-6c0-.3 0-.7.1-1 .3-.7.9-1.4 2-1.4 1.4 0 2 1.1 2 2.6V20h2.7v-6.7Z"
      />
    </svg>
  );
}

function iconFor(label: string) {
  if (label === "Instagram") return <InstagramIcon />;
  if (label === "Facebook") return <FacebookIcon />;
  return <LinkedInIcon />;
}

export function SocialIcons({
  links,
  className,
}: {
  links: SocialLink[];
  className?: string;
}) {
  if (links.length === 0) return null;

  return (
    <div className={className ? `social-icons ${className}` : "social-icons"}>
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Crystal Ragsdale-Haudek on ${link.label}`}
        >
          {iconFor(link.label)}
        </a>
      ))}
    </div>
  );
}
