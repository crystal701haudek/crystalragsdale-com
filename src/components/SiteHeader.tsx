"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SocialIcons } from "@/components/SocialIcons";
import { navItems, siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header>
      <div className="wrap nav">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          Crystal Ragsdale-Haudek
          <small>Educate · Inspire · Connect · Empower</small>
        </Link>
        <nav aria-label="Primary">
          <ul className={open ? "open" : ""}>
            {navItems.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href} className={active ? "active" : ""}>
                  <Link href={item.href} onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="nav-social">
              <SocialIcons links={siteConfig.socialLinks} />
            </li>
          </ul>
          <button
            className="burger"
            type="button"
            aria-expanded={open}
            aria-controls="primary-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <i />
            <i />
            <i />
          </button>
        </nav>
      </div>
    </header>
  );
}
