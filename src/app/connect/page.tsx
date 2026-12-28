import type { Metadata } from "next";
import { BookingForm, ContactForm } from "@/components/ConnectForms";
import { SignupForm } from "@/components/SignupForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Connect" };

export default async function ConnectPage({
  searchParams,
}: {
  searchParams: Promise<{ inquiry?: string; subject?: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      <section
        style={{ background: "linear-gradient(120deg,var(--blush),var(--ivory) 60%,var(--skypale))", padding: "52px 0" }}
      >
        <div className="wrap center-hero">
          <div className="eyebrow">Connect</div>
          <h1 style={{ fontSize: 52, marginTop: 8 }}>Let&apos;s work together.</h1>
          <p style={{ marginTop: 10, fontSize: 19, color: "var(--muted)" }}>
            Speaking, training, media and general inquiries.
          </p>
        </div>
      </section>

      <section id="booking">
        <div className="wrap two" style={{ gridTemplateColumns: "1.25fr .75fr", gap: 48 }}>
          <div>
            <div className="part">Request a booking</div>
            <p>
              I&apos;d love to bring a motivational talk, sales training, Confident Communication with Crystal, or a book
              reading to your school, business, or community. Tell me about your event, and I&apos;ll get back to you
              personally.
            </p>
            <div style={{ marginTop: 18 }}>
              <BookingForm initialInquiry={params.inquiry} />
            </div>
          </div>
          <div>
            <div className="part">Upcoming events</div>
            {siteConfig.upcomingEvents.length === 0 ? (
              <p className="event-fallback">{siteConfig.upcomingEventsFallback}</p>
            ) : (
              <ul>
                {siteConfig.upcomingEvents.map((event) => (
                  <li key={`${event.date}-${event.location}`}>
                    <strong>{event.date}</strong> · {event.location}
                    <div>{event.description}</div>
                  </li>
                ))}
              </ul>
            )}
            <div className="part" style={{ marginTop: 26 }}>
              Past events
            </div>
            <img
              src={siteConfig.photos.pastEvent.src ?? ""}
              alt={siteConfig.photos.pastEvent.alt}
              style={{ width: "100%", borderRadius: 12, display: "block" }}
            />
            <p style={{ fontSize: 15, color: "var(--muted)", marginTop: 8 }}>
              Looking back: a past book signing at a library, April 25, 2025.
            </p>
          </div>
        </div>
      </section>

      <section className="tint-blush" id="contact">
        <div className="wrap two" style={{ gridTemplateColumns: "1fr 1fr", gap: 48 }}>
          <div>
            <h2>I&apos;d love to hear from you.</h2>
            <div className="rule" />
            <p>
              Whether you&apos;d like to talk about my books, education, speaking, or sales training, or learn more about
              More Than The Mic or Choosing Texas Real Estate Group, please reach out.
            </p>
            <div style={{ marginTop: 18 }}>
              <ContactForm initialSubject={params.subject} />
            </div>
            <p style={{ marginTop: 18 }}>
              <b>Email:</b> <a href={`mailto:${siteConfig.publicEmail}`}>{siteConfig.publicEmail}</a>
            </p>
            {siteConfig.socialLinks.length > 0 ? (
              <p>
                <b>Social:</b>{" "}
                {siteConfig.socialLinks.map((link, index) => (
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
          <div id="email-list">
            <h2>Join the email list</h2>
            <div className="rule" />
            <p>
              Stay in touch for new blog posts, news about <em>Nati and the Butterfly</em>, signed-copy availability,
              upcoming readings and events, and speaking and sales training updates.
            </p>
            <div style={{ marginTop: 18 }}>
              <SignupForm id="connect-signup" />
            </div>
            <p style={{ fontSize: 15, color: "var(--muted)", marginTop: 10 }}>
              We respect your privacy. You can <a href="/unsubscribe">unsubscribe</a> at any time.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
