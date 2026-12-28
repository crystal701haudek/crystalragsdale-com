import type { Metadata } from "next";
import Link from "next/link";
import { PhotoSlot } from "@/components/PhotoSlot";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Community & Service" };

export default function CommunityPage() {
  return (
    <>
      <section
        style={{ background: "linear-gradient(120deg,var(--blush),var(--ivory) 60%,var(--skypale))", padding: "64px 0" }}
      >
        <div className="wrap center-hero" style={{ maxWidth: 900 }}>
          <div className="eyebrow">Community &amp; Service</div>
          <h1 style={{ fontSize: 54, marginTop: 8 }}>
            Education, connection and service are at the heart of everything I do.
          </h1>
          <div className="rule" />
          <p style={{ fontSize: 20 }}>
            I believe that what we learn, what we share and how we serve others can change lives.
          </p>
          <p style={{ marginTop: 10 }}>I live in Magnolia, Texas, just north of Houston.</p>
        </div>
      </section>

      <section className="fullphoto banner">
        <PhotoSlot photo={siteConfig.photos.communityBanner} wide />
      </section>

      <section>
        <div className="wrap pillars">
          <div className="pillar">
            <div className="num">01</div>
            <div>
              <h2>Education</h2>
              <p>
                As an adjunct professor at Lone Star College, I teach communication courses and help students build the
                skills and confidence to express themselves. Through Confident Communication with Crystal, I help students
                discover who they are and find their voice.
              </p>
              <PhotoSlot photo={siteConfig.photos.teaching} />
              <Link className="btn secondary" href="/confident-communication">
                Explore Confident Communication
              </Link>
            </div>
          </div>
          <div className="pillar">
            <div className="num">02</div>
            <div>
              <h2>Community</h2>
              <p>I care deeply about the people and communities of Magnolia and the greater Houston area.</p>
              <PhotoSlot
                photo={siteConfig.photos.civicEngagement}
                className="civic-photo"
                imgClassName="object-cover object-top"
              />
              <div className="note civic-caption">Civic engagement and showing up for our community.</div>
            </div>
          </div>
          <div className="pillar">
            <div className="num">03</div>
            <div>
              <h2>Volunteerism</h2>
              <p>I serve on the Houston Livestock Show and Rodeo Souvenir Program Committee.</p>
              <PhotoSlot photo={siteConfig.photos.rodeo} />
            </div>
          </div>
          <div className="pillar">
            <div className="num">04</div>
            <div>
              <h2>Advocacy</h2>
              <p>
                I believe in kindness, confidence, acceptance, and standing up for both young people and families. Through
                my writing, my teaching, and my speaking, I want to help young people see their own worth and embrace what
                makes them different, and to advocate for families walking through crisis, cancer, and loss so no family
                feels alone in their hardest season.
              </p>
              <PhotoSlot
                photo={siteConfig.photos.advocacyPurple}
                className="advocacy-photo"
                imgClassName="object-cover object-center"
              />
              <div className="note advocacy-caption">
                Standing together in purple in honor of my late father and pancreatic cancer awareness.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="tint-blush" style={{ textAlign: "center" }}>
        <div className="wrap">
          <p style={{ fontWeight: 700, color: "var(--plum)", fontSize: 20 }}>
            Interested in working together on a community effort?
          </p>
          <div className="btns" style={{ marginTop: 14, justifyContent: "center" }}>
            <Link className="btn primary" href="/connect#contact">
              Contact Crystal
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
