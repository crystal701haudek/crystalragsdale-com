import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

/** Refresh static pages daily so the footer year stays current after New Year. */
export const revalidate = 86400;

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.displayName} | Educate. Inspire. Connect. Empower.`,
    template: `%s | ${siteConfig.displayName}`,
  },
  description:
    "Crystal Ragsdale-Haudek is an educator, entrepreneur, REALTOR®, author and speaker in Magnolia, Texas.",
  metadataBase: new URL(`https://${siteConfig.domain}`),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter socialLinks={siteConfig.socialLinks} />
      </body>
    </html>
  );
}
