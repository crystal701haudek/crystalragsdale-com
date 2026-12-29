import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "About Crystal" };

export default function AboutPage() {
  return (
    <section
      className="about-hero"
      style={{ background: "linear-gradient(120deg,var(--blush),var(--ivory) 60%,var(--skypale))" }}
    >
      <div className="wrap aboutgrid">
        <div>
          <img className="fam" src={siteConfig.photos.aboutFamily.src ?? ""} alt={siteConfig.photos.aboutFamily.alt} />
          <div className="note">Crystal with her family</div>
          <img
            className="fam cover"
            style={{ marginTop: 22, objectPosition: siteConfig.photos.familyPainting.position }}
            src={siteConfig.photos.familyPainting.src ?? ""}
            alt={siteConfig.photos.familyPainting.alt}
          />
          <div className="note">Crystal and family painting together with her late father, who passed from pancreatic cancer in 2020.</div>
        </div>
        <div className="prose">
          <div className="eyebrow">About Crystal</div>
          <h1 style={{ fontSize: 52, marginTop: 8 }}>Educate. Inspire. Connect. Empower.</h1>
          <div className="rule" />
          <div
            className="name"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 32,
              color: "var(--plum)",
              fontWeight: 600,
              marginBottom: 4,
            }}
          >
            {siteConfig.displayName}
          </div>
          <div
            className="roles"
            style={{ fontWeight: 600, color: "var(--green)", fontSize: 17, letterSpacing: ".3px", marginBottom: 18 }}
          >
            Educator. Entrepreneur. REALTOR®. Author. Speaker.
          </div>
          <p>
            With more than 25 years of experience in media, sales and leadership, I have built a career around the power
            of communication, meaningful relationships and helping others succeed.
          </p>
          <p>
            Today, I bring that experience into the classroom, the boardroom, my businesses and my community. Through
            professional development, entrepreneurship, writing and speaking, I share what I have learned, encourage
            others to embrace their potential and pursue opportunities to make a meaningful difference.
          </p>
          <p>
            My faith is my foundation. My family is my inspiration. Education, connection and service are at the heart of
            everything I do.
          </p>
          <p>
            I am a woman of faith, a wife, a mother and an entrepreneur who believes we are never too old to learn, never
            too experienced to grow and never too far along in life to bet on ourselves.
          </p>
          <p>
            My passions may be different, but my purpose remains the same: to educate, inspire, empower and make a
            positive impact.
          </p>
          <p className="closing-line" style={{ fontWeight: 700, color: "var(--plum)", fontSize: 20 }}>
            Many passions. One purpose. Making a positive impact.
          </p>
          <p>
            I was born and raised in McAllen, Texas, and I fell in love with writing at an early age. I began my sales
            career in 1998 and moved into sales management in 2001. With more than 25 years in media, sales, and
            leadership, I have led sales teams, developed talent, and built lasting relationships across television,
            radio, and digital advertising in the Rio Grande Valley, San Antonio, and Houston.
          </p>
          <p>
            Entrepreneurship has long been part of who I am. I owned a construction company from 2003 to 2008, and that
            entrepreneurial drive continues today through my advertising agency, More Than The Mic, and Choosing Texas
            Real Estate Group, where I am a co-founder and real estate agent. I&apos;m also an adjunct professor at Lone Star
            College, where I teach communication courses. I earned my bachelor&apos;s degree from the University of Texas
            at San Antonio and my Master of Arts in Communication and Media Studies from the University of the Incarnate
            Word. I live in Magnolia, Texas, just north of Houston. I am a mother of three, and my husband and I are part
            of a blended family of five children.
          </p>
          <p>
            In 2025, I published <em>Nati and the Butterfly</em>, the first in my series of children&apos;s books
            celebrating kindness, courage and embracing our differences. My hope is that my stories inspire and bring joy
            to everyone who reads them.
          </p>
          <p>
            That same hope is at the center of my speaking. My years in media sales, teaching, advertising, real estate,
            and writing all come back to the same thing: connecting with people, listening well, and communicating with
            heart. For me, it all comes full circle when I share what I&apos;ve learned. I talk about overcoming
            obstacles, facing grief, and being a positive light even when you don&apos;t feel like you shine, because
            I&apos;ve learned that the hardest seasons can also be the ones that teach us the most about strength, love,
            and hope.
          </p>
          <div className="quote">
            &quot;I am my mother&apos;s and my father&apos;s daughter. Nothing makes me prouder to say. I am who I am
            because of them both.&quot;
            <cite>
              — from the author&apos;s note in <em>Nati and the Butterfly</em>
            </cite>
          </div>
          <div className="btns">
            <Link className="btn primary" href="/connect?inquiry=Speaking#booking">
              Invite Crystal to Speak
            </Link>
            <Link className="btn secondary" href="/connect#contact">
              Contact Crystal
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
