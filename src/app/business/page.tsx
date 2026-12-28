import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Business Ventures" };

export default function BusinessPage() {
  const micUrl = siteConfig.moreThanTheMicLive ? siteConfig.moreThanTheMicUrl : null;

  return (
    <>
      <section
        style={{ background: "linear-gradient(120deg,var(--blush),var(--ivory) 60%,var(--skypale))", padding: "60px 0" }}
      >
        <div className="wrap center-hero">
          <div className="eyebrow">Business Ventures</div>
          <h1 style={{ fontSize: 50, marginTop: 10 }}>
            My businesses may serve different audiences, but they all share one purpose: to educate, inspire and empower
            others.
          </h1>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="bizpair page">
            <div className="bizcol">
              <div className="logo-white">
                <img src="/assets/more-than-the-mic-logo.png" alt="More Than The Mic logo" />
              </div>
              <h3>More Than The Mic</h3>
              <div className="bizdesc">Talent partnerships, advertising and media strategy.</div>
              <div className="tagline">Beyond the microphone. Beyond traditional media.</div>
              <p>
                More Than The Mic brings together decades of media experience, authentic talent, strategic marketing and
                meaningful brand partnerships. Our agency connects businesses with voices that resonate, stories that
                matter and marketing opportunities that extend beyond traditional advertising.
              </p>
              {micUrl ? (
                <>
                  <a className="btn primary" href={micUrl} rel="noopener noreferrer" target="_blank">
                    Visit More Than The Mic
                  </a>
                  <div className="ext">{micUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}</div>
                </>
              ) : null}
            </div>
            <div className="bizcol">
              <div className="logo-white">
                <img src="/assets/choosing-texas-header.png" alt="Choosing Texas Real Estate Group logo" />
              </div>
              <h3>Choosing Texas Real Estate Group</h3>
              <div className="bizdesc">Real estate, homeownership and investment.</div>
              <div className="tagline">Educating. Guiding. Opening doors.</div>
              <p>
                Real estate is about more than buying and selling homes. Through Choosing Texas Real Estate Group, my
                husband and I help buyers, sellers and investors navigate their real estate journeys with confidence,
                transparency and care.
              </p>
              <a className="btn primary" href={siteConfig.choosingTexasUrl} rel="noopener noreferrer" target="_blank">
                Visit Choosing Texas Real Estate Group
              </a>
              <div className="ext">choosingtexasrealestate.com</div>
              {siteConfig.choosingTexasSocial.length > 0 ? (
                <p className="bizsocial">
                  Choosing Texas Real Estate Group:{" "}
                  {siteConfig.choosingTexasSocial.map((link, index) => (
                    <span key={link.href}>
                      {index > 0 ? " · " : ""}
                      <a href={link.href} rel="noopener noreferrer" target="_blank">
                        {link.label}
                      </a>
                    </span>
                  ))}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </section>
      <section className="closings">
        <div className="wrap">
          <div className="closing-pair">
            <figure>
              <img
                src={siteConfig.photos.fidelityClosing.src ?? ""}
                alt={siteConfig.photos.fidelityClosing.alt}
                style={{ objectPosition: siteConfig.photos.fidelityClosing.position }}
              />
            </figure>
            <figure>
              <img
                src={siteConfig.photos.stewartClosing.src ?? ""}
                alt={siteConfig.photos.stewartClosing.alt}
                style={{ objectPosition: siteConfig.photos.stewartClosing.position }}
              />
            </figure>
          </div>
        </div>
      </section>
      <section className="fullphoto">
        <img src={siteConfig.photos.couple.src ?? ""} alt={siteConfig.photos.couple.alt} />
        <div className="cap">Crystal and her husband, co-founders of Choosing Texas Real Estate Group</div>
      </section>
    </>
  );
}
