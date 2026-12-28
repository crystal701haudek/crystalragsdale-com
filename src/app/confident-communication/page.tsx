import type { Metadata } from "next";
import Link from "next/link";
import { PhotoSlot } from "@/components/PhotoSlot";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Confident Communication" };

export default function ConfidentPage() {
  return (
    <>
      <section
        className="ccc-hero"
        style={{ background: "linear-gradient(120deg,var(--blush),var(--ivory) 60%,var(--skypale))", padding: "56px 0" }}
      >
        <div className="wrap two" style={{ gridTemplateColumns: "1.1fr .9fr", alignItems: "center" }}>
          <div>
            <div className="eyebrow">Confident Communication</div>
            <h1 style={{ fontSize: 54, marginTop: 10 }}>Find your voice. Own your confidence.</h1>
            <div className="rule" />
            <p style={{ fontSize: 19 }}>
              Communication is at the foundation of everything we do. I believe confidence can be taught, developed and
              strengthened, and I tailor my teaching to the people I&apos;m working with. For students, that means
              discovering who they are and finding their voice. For professionals, it means owning their product,
              mastering the art of the sale, and communicating confidently throughout the sales process.
            </p>
            <div className="btns">
              <Link className="btn primary" href="/connect?inquiry=Sales%20training#booking">
                Ask About Sales Training
              </Link>
              <Link className="btn secondary" href="/connect?inquiry=Confident%20Communication%20with%20Crystal%20course#booking">
                Ask About the Student Course
              </Link>
            </div>
          </div>
          <div className="logo-white">
            <img src="/assets/ccc-horizontal-new.png" alt="Confident Communication with Crystal logo" />
          </div>
        </div>
      </section>

      <section>
        <div className="wrap two">
          <div className="prose">
            <div className="part">Professional Training</div>
            <h2>Sales Training for Professionals</h2>
            <div
              className="tagline"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
                fontSize: 22,
                color: "var(--berry)",
                marginBottom: 12,
              }}
            >
              Own your product. Master the art of the sale.
            </div>
            <p>
              I began my sales career in 1998 and moved into sales management in 2001. Today, I draw on that experience to
              help professionals and sales teams own their product and master the art of the sale.
            </p>
            <p>
              Participants learn to cold call with confidence and to communicate clearly at every stage of the sales
              funnel, so they can explain their product&apos;s value and build lasting customer relationships. Each
              session is tailored to your team and its goals.
            </p>
            <Link className="btn primary" href="/connect?inquiry=Sales%20training#booking">
              Ask About Sales Training
            </Link>
          </div>
          <div>
            <PhotoSlot photo={siteConfig.photos.trainingTeam} tall />
            <div className="note">
              Confident communication and sales training can be an open door to opportunity for your team or students.
            </div>
          </div>
        </div>
      </section>

      <section className="tint-blush">
        <div className="wrap two" style={{ gridTemplateColumns: ".7fr 1.3fr" }}>
          <div className="logo-white" style={{ aspectRatio: "1 / 1" }}>
            <img src="/assets/ccc-monogram-new.png" alt="Confident Communication with Crystal monogram" />
          </div>
          <div className="prose">
            <div className="part">For Students</div>
            <h2>Confident Communication with Crystal for Students</h2>
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
                fontSize: 22,
                color: "var(--berry)",
                marginBottom: 12,
              }}
            >
              Know who you are. Find your voice.
            </div>
            <p>
              Confident Communication with Crystal is a six-week confidence course for high school students. It helps
              students discover who they are, recognize their strengths and values, and find their voice.
            </p>
            <p>
              Over the six weeks, students practice introducing themselves, interviewing, telling their stories, and
              giving speeches, building toward a final presentation. They leave better prepared for college, careers and
              life.
            </p>
            <p>
              The course is available in general and faith-based versions and can be adapted for summer, spring, fall, or
              workshops.
            </p>
            <p>Schools and programs interested in bringing the course to their students are welcome to reach out.</p>
            <Link
              className="btn primary"
              href="/connect?inquiry=Confident%20Communication%20with%20Crystal%20course#booking"
            >
              Ask About Confident Communication with Crystal
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
