import type { Metadata } from "next";
import Link from "next/link";
import { FamilyVideo } from "@/components/FamilyVideo";
import { PhotoSlot } from "@/components/PhotoSlot";
import { SignupForm } from "@/components/SignupForm";
import { getPublishedPosts } from "@/data/blog";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Books & Inspiration" };

export default function BooksPage() {
  const featuredPost = getPublishedPosts()[0];

  return (
    <>
      <div className="subnav">
        <div className="wrap">
          <a href="#books">Children’s Books</a>
          <a href="#speaking">Motivational Speaking</a>
          <a href="#reflections">Personal Reflections</a>
        </div>
      </div>

      <div className="pagehero" id="books">
        <div className="wrap">
          <div>
            <img className="bookimg" src="/assets/nati-front-cover.jpg" alt="Nati and the Butterfly front cover" />
          </div>
          <div>
            <div className="eyebrow">Books &amp; Inspiration · Children’s Books</div>
            <h1 style={{ marginTop: 8 }}>A story about being different, finding courage, and choosing kindness.</h1>
            <div className="name serif" style={{ fontSize: 30, marginTop: 14 }}>
              <em>Nati and the Butterfly</em>
            </div>
            <div className="by">By {siteConfig.bookAuthor}</div>
            <div className="series">The first in a series of children&apos;s books about kindness.</div>
            <div className="btns">
              <Link className="btn primary" href="/connect?subject=Signed%20copy%20request#contact">
                Ask About a Signed Copy
              </Link>
              <Link className="btn secondary" href="/connect?inquiry=Book%20reading%20or%20signing#booking">
                Invite Crystal to Read
              </Link>
            </div>
          </div>
        </div>
      </div>

      <section>
        <div className="wrap two">
          <div className="prose">
            <h2>About the story</h2>
            <div className="rule" />
            <p>
              Nati and her Gpa are the best of friends, and Nati likes to believe she is his favorite. Nati has alopecia
              and hasn&apos;t had hair on her head since she was two, but she doesn&apos;t care, and she confidently tells
              anyone who asks, &quot;It will grow back one day.&quot;
            </p>
            <p>
              When Gpa seems a little tired, he gives Nati a tender blessing and a promise that he will always be with
              her. Nati has a special request of her own, and Gpa promises to keep it.
            </p>
            <p>
              With warm, colorful illustrations, <em>Nati and the Butterfly</em> is a story about the love between a
              granddaughter and her grandfather. It&apos;s a gentle way to begin conversations about love, feeling
              different, and why kindness is better.
            </p>
          </div>
          <div>
            <div className="gallery">
              <img src="/assets/nati-illustration-001.png" alt="Illustration from Nati and the Butterfly" />
              <img src="/assets/nati-illustration-004.png" alt="Illustration from Nati and the Butterfly" />
              <img src="/assets/nati-illustration-005.png" alt="Illustration from Nati and the Butterfly" />
              <img src="/assets/nati-illustration-008.png" alt="Illustration from Nati and the Butterfly" />
            </div>
            <div className="caption">Illustrations from inside the book</div>
          </div>
        </div>
      </section>

      <section className="tint-blush">
        <div className="wrap two">
          <div className="prose">
            <h2>The story behind the story</h2>
            <div className="rule" />
            <p>
              <em>Nati and the Butterfly</em> was inspired by personal experiences within my family and the loss of my
              dad.
            </p>
            <p>
              Those experiences inspired me to write about a little girl who is different and proud of who she is. After
              losing my dad, the butterfly became a reminder that the people we love can still feel close, even when we
              can&apos;t see them. I hope this book helps children see their own worth and shows why kindness is better.
            </p>
          </div>
          <FamilyVideo />
        </div>
      </section>

      <section>
        <div className="wrap two">
          <div className="prose">
            <h2>A series about kindness</h2>
            <div className="rule" />
            <p>
              <em>Nati and the Butterfly</em> is the first in a series of children&apos;s books about kindness. My hope is
              that these stories help children see themselves, celebrate what makes each child unique, and show that
              kindness is better.
            </p>
            <p style={{ fontStyle: "italic", color: "var(--muted)" }}>Join the email list to hear what&apos;s next.</p>
            <h2 style={{ marginTop: 36 }}>Signed copies and event requests</h2>
            <div className="rule" />
            <p>
              Online availability for <em>Nati and the Butterfly</em> is limited right now while I work on making the book
              easier to find again. In the meantime, I have a small number of copies available for signed-copy requests,
              readings, and local events.
            </p>
            <p>
              If you&apos;d like a signed copy, or you&apos;d like to invite me to read at your school, library,
              bookstore, or community event, please send me a note and I&apos;ll get back to you personally.
            </p>
            <div className="btns">
              <Link className="btn primary" href="/connect?subject=Signed%20copy%20request#contact">
                Ask About a Signed Copy
              </Link>
              <Link className="btn secondary" href="/connect?inquiry=Book%20reading%20or%20signing#booking">
                Invite Crystal to Read
              </Link>
            </div>
          </div>
          <div>
            <div className="details">
              <h3>Book details</h3>
              <dl>
                <dt>Title</dt>
                <dd>Nati and the Butterfly</dd>
                <dt>Author</dt>
                <dd>{siteConfig.bookAuthor}</dd>
                <dt>Format</dt>
                <dd>Illustrated children&apos;s picture book, 30 pages</dd>
                <dt>Editions</dt>
                <dd>
                  Paperback (ISBN 978-1-63784-861-6) · Hardcover (ISBN 978-1-63784-863-0) · eBook (ISBN 978-1-63784-862-3)
                </dd>
                <dt>Language</dt>
                <dd>English</dd>
                <dt>Published</dt>
                <dd>2025</dd>
              </dl>
            </div>
            <img
              className="fam"
              style={{
                marginTop: 28,
                maxWidth: 340,
                width: "100%",
                height: "auto",
                aspectRatio: "3 / 4",
                objectFit: "contain",
                marginLeft: "auto",
                marginRight: "auto",
              }}
              src="/assets/holding-nati-book.jpg"
              alt="A hand holding the printed book Nati and the Butterfly"
            />
            <div className="caption">The printed book</div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="part">Past events</div>
          <div className="signing-row">
            <img
              src={siteConfig.photos.pastEvent.src ?? ""}
              alt={siteConfig.photos.pastEvent.alt}
              style={{ objectPosition: siteConfig.photos.pastEvent.position ?? "50% 12%" }}
            />
            <img
              src={siteConfig.photos.mcallenSigning.src ?? ""}
              alt={siteConfig.photos.mcallenSigning.alt}
              style={{ objectPosition: siteConfig.photos.mcallenSigning.position }}
            />
            <img
              className="object-cover object-top"
              src={siteConfig.photos.mcallenStaffBook.src ?? ""}
              alt={siteConfig.photos.mcallenStaffBook.alt}
              style={{ objectFit: "cover", objectPosition: "top" }}
            />
          </div>
        </div>
      </section>

      <section className="tint-blush" id="speaking">
        <div className="wrap">
          <div className="part">Motivational Speaking &amp; Leadership</div>
          <div className="feature" style={{ borderTop: "none", paddingTop: 0 }}>
            <div className="media">
              <PhotoSlot photo={siteConfig.photos.speaking} className="speaking-photo" />
            </div>
            <div className="prose">
              <h2>Your next chapter is yours to write.</h2>
              <div className="rule" />
              <p>
                Life brings challenges, unexpected changes and opportunities to begin again. Through my personal and
                professional experiences, I speak about faith, grief, resilience, leadership, motherhood, entrepreneurship
                and having the courage to bet on yourself.
              </p>
              <p>My goal is not simply to motivate people for a moment, but to empower them to move forward with purpose.</p>
              <p>
                My experience in media sales, teaching as an adjunct professor, advertising, real estate, and writing
                shapes every talk. Each of these roles has taught me how much connection, encouragement, and clear
                communication matter, whether the moment is personal or professional.
              </p>
              <p>
                I tailor each talk to the audience, whether that&apos;s a school, a church, a community group, a
                nonprofit, or a company team.
              </p>
            </div>
          </div>
          <h3 style={{ fontSize: 30, margin: "30px 0 16px" }}>Speaking topics</h3>
          <div className="topics">
            <div className="topic">
              <h4>Overcoming Obstacles</h4>
              <p>
                Every one of us faces moments that feel bigger than we are. This talk is about finding the courage to keep
                going when the path gets hard, leaning on the people who believe in us, and discovering the strength we
                didn&apos;t know we had.
              </p>
            </div>
            <div className="topic">
              <h4>Facing Grief</h4>
              <p>
                Grief is one of the most personal journeys we take, and no two people walk it the same way. This talk
                offers a gentle, hopeful look at loss: how we honor the people we love, how we carry their memory forward,
                and how love can stay close even when someone is no longer here.
              </p>
            </div>
            <div className="topic">
              <h4>Being a Positive Light, Even When You Don&apos;t Feel Like You Shine</h4>
              <p>
                Some days, shining feels impossible. This talk is about choosing kindness, hope, and encouragement anyway,
                for ourselves and for the people around us, and remembering that even a small light can make a difference.
              </p>
            </div>
            <div className="topic">
              <h4>Faith, Leadership, and Betting on Yourself</h4>
              <p>
                We are never too old to learn, never too experienced to grow and never too far along in life to bet on
                ourselves. Drawing on my experiences in leadership, motherhood and entrepreneurship, this talk encourages
                audiences to live with faith, lead with purpose and take the next step toward their own goals.
              </p>
            </div>
          </div>
          <h3 style={{ fontSize: 30, margin: "36px 0 10px" }}>Audiences</h3>
          <p>
            Talks can be tailored for schools and student groups, libraries and community organizations, churches and
            faith communities, nonprofits and support groups, businesses and professional teams, and events for families
            and caregivers.
          </p>
          <p style={{ marginTop: 22, fontWeight: 700, color: "var(--plum)" }}>
            Interested in having me speak at your event?
          </p>
          <div className="btns" style={{ marginTop: 12 }}>
            <Link className="btn primary" href="/connect?inquiry=Speaking#booking">
              Request a Speaking Engagement
            </Link>
          </div>
        </div>
      </section>

      <section id="reflections">
        <div className="wrap">
          <div className="part">Personal Reflections · The Blog</div>
          <div className="prose">
            <h2>Let’s keep growing together.</h2>
            <div className="rule" />
            <p>This is a space for meaningful conversations about life, business, education, faith, family and personal growth.</p>
            <p>Join me as I share lessons learned, stories worth telling and opportunities to keep learning, growing and shining.</p>
          </div>
          <div className="chips">
            <span>All</span>
            <span>Life &amp; Personal Growth</span>
            <span>Business &amp; Leadership</span>
            <span>Education</span>
            <span>Faith &amp; Family</span>
          </div>
          <div className="posts featured-post">
            {featuredPost ? (
              <article className="post">
                <div className="pc">
                  <div className="cat">{featuredPost.date}</div>
                  <h4>
                    <Link href={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link>
                  </h4>
                  <p className="blog-byline">{featuredPost.byline}</p>
                  {featuredPost.excerpt.map((paragraph) => (
                    <p key={paragraph} className="blog-excerpt">
                      {paragraph}
                    </p>
                  ))}
                  <Link className="blog-read" href={`/blog/${featuredPost.slug}`}>
                    Read Full Post →
                  </Link>
                </div>
              </article>
            ) : null}
          </div>
          <div style={{ marginTop: 28, maxWidth: 460 }}>
            <h3 style={{ fontSize: 28, marginBottom: 8 }}>Stay connected</h3>
            <p style={{ marginBottom: 14 }}>Get new blog posts and news delivered to your inbox.</p>
            <SignupForm id="blog-signup" />
            <p style={{ fontSize: 15, color: "var(--muted)", marginTop: 10 }}>
              You can <a href="/unsubscribe">unsubscribe</a> at any time.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
