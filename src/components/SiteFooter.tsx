import Link from "next/link";
import { CopyrightYear } from "@/components/CopyrightYear";
import type { SocialLink } from "@/lib/site-config";

export function SiteFooter({ socialLinks }: { socialLinks: SocialLink[] }) {
  return (
    <footer>
      <div className="wrap">
        <div className="sig">Live with faith. Lead with purpose. Leave a positive impact.</div>
        <div className="frow">
          <div className="brand">
            Crystal Ragsdale-Haudek
            <small>Education · Faith · Leadership · Community · Inspiration</small>
          </div>
          <div>
            © <CopyrightYear /> Crystal Ragsdale-Haudek · Magnolia, Texas ·{" "}
            <Link href="/connect#email-list">Email signup</Link>
          </div>
          {socialLinks.length > 0 ? (
            <div className="social">
              {socialLinks.map((link) => (
                <a key={link.href} href={link.href} rel="noopener noreferrer" target="_blank">
                  {link.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
