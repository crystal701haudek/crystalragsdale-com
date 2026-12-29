import Link from "next/link";
import { PhotoSlot } from "@/components/PhotoSlot";
import { getLatestPost } from "@/data/blog";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  const micUrl = siteConfig.moreThanTheMicLive ? siteConfig.moreThanTheMicUrl : null;
  const latestPost = getLatestPost();

  return (
    <>
      <div className="hero">
        <div className="wrap">
          <div className="hero-intro">
            <div className="eyebrow">Welcome</div>
            <h1>
              Educate. Inspire.
              <br />
              <span>Connect.</span> <span className="empower">Empower.</span>
            </h1>
            <div className="name">{siteConfig.displayName}</div>
          </div>
          <PhotoSlot photo={siteConfig.photos.homeHero} className="photo-frame" />
          <div className="hero-rest">
            <div className="roles">Educator | Entrepreneur | REALTOR® | Author | Speaker</div>
            <p className="lead">
              With more than 25 years of experience in media, sales and leadership, I have built my career around
              connecting people, developing talent and helping others recognize their potential.
            </p>
            <p>Today, I bring that experience into the classroom, real estate, my advertising agency and my community.</p>
            <div className="btns">
              <a className="btn primary" href="#work">
                Explore My Work
              </a>
              <Link className="btn secondary" href="/connect">
                Let’s Connect
              </Link>
            </div>
          </div>
        </div>
      </div>

      <section id="work">
        <div className="wrap">
          <div className="section-title">
            <h2>One purpose. Many passions.</h2>
            <div className="rule" />
          </div>
          <div className="rows">
            <div className="row">
              <div className="rowmedia">
                <PhotoSlot photo={siteConfig.photos.homeAbout} />
              </div>
              <div className="rowtext">
                <div className="eyebrow">About Crystal</div>
                <h3>My story, education and family</h3>
                <p>Learn more about my personal story, education, professional background, family and values.</p>
                <Link className="btn primary" href="/about">
                  Meet Crystal
                </Link>
              </div>
            </div>
            <div className="row rev">
              <div className="rowmedia">
                <PhotoSlot photo={siteConfig.photos.homeCommunity} />
              </div>
              <div className="rowtext">
                <div className="eyebrow">Community &amp; Service</div>
                <div className="tagline">Education, connection and service are at the heart of everything I do.</div>
                <p>
                  I live in Magnolia, Texas, just north of Houston. I care about education, community, volunteer service,
                  and advocacy for kindness, confidence and acceptance.
                </p>
                <Link className="btn primary" href="/community">
                  Explore Community &amp; Service
                </Link>
              </div>
            </div>
            <div className="row">
              <div className="rowmedia white">
                <img className="logo" src="/assets/ccc-stacked-new.png" alt="Confident Communication with Crystal logo" />
              </div>
              <div className="rowtext">
                <div className="eyebrow">Confident Communication with Crystal</div>
                <div className="tagline">Find your voice. Own your confidence.</div>
                <p>
                  I help students discover who they are and find their voice, and I help professionals own their product
                  and communicate confidently throughout the sales process.
                </p>
                <Link className="btn primary" href="/confident-communication">
                  Explore Confident Communication
                </Link>
              </div>
            </div>
            <div className="row rev">
              <div className="rowmedia">
                <img className="cover" src="/assets/nati-front-cover.jpg" alt="Nati and the Butterfly cover" />
              </div>
              <div className="rowtext">
                <div className="eyebrow">Books &amp; Inspiration</div>
                <div className="tagline">Little stories. Life-changing lessons.</div>
                <p>
                  <em>Nati and the Butterfly</em>, my motivational speaking, and personal reflections on life, faith,
                  family and growth.
                </p>
                <Link className="btn primary" href="/books">
                  Explore Books &amp; Inspiration
                </Link>
              </div>
            </div>
            <div className="row">
              <div className="rowmedia">
                <PhotoSlot photo={siteConfig.photos.homeSpeaking} />
              </div>
              <div className="rowtext">
                <div className="eyebrow">Motivational Speaking &amp; Leadership</div>
                <div className="tagline">Your next chapter is yours to write.</div>
                <p>
                  I speak about faith, grief, resilience, leadership, motherhood, entrepreneurship and having the courage
                  to bet on yourself.
                </p>
                <Link className="btn primary" href="/connect?inquiry=Speaking#booking">
                  Invite Crystal to Speak
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bizband">
        <div className="wrap">
          <div className="section-title">
            <div className="eyebrow">Business Ventures</div>
            <h2>My businesses</h2>
            <div className="rule" />
          </div>
          <div className="bizpair">
            <div className="bizcol">
              <div className="logo-dark">
                <img src="/assets/more-than-the-mic-logo-dark.png" alt="More Than The Mic logo" />
              </div>
              <h3>More Than The Mic</h3>
              <p>Talent partnerships, advertising and media strategy.</p>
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
              <p>Real estate, homeownership and investment.</p>
              <a className="btn primary" href={siteConfig.choosingTexasUrl} rel="noopener noreferrer" target="_blank">
                Visit Choosing Texas Real Estate Group
              </a>
              <div className="ext">choosingtexasrealestate.com</div>
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: 30 }}>
            <Link className="btn secondary" href="/business">
              Explore Business Ventures
            </Link>
          </div>
        </div>
      </section>

      {latestPost ? (
        <section className="latest-reflection">
          <div className="wrap latest-grid">
            <img
              src={latestPost.image.src}
              alt={latestPost.image.alt}
              style={{ objectPosition: latestPost.image.position }}
            />
            <div>
              <div className="eyebrow">Latest Reflection</div>
              <h2>{latestPost.title}</h2>
              <div className="blog-meta">{latestPost.date}</div>
              <p>{latestPost.excerpt[0]}</p>
              <Link className="btn primary" href={`/reflections/${latestPost.slug}`}>
                Read the reflection
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <section className="blogband">
        <div className="wrap">
          <h2>Let’s keep growing together.</h2>
          <div className="rule" />
          <p>Personal reflections on life, business, education, faith, family and personal growth.</p>
          <div className="btns">
            <Link className="btn light" href="/reflections">
              Read My Reflections
            </Link>
            <Link className="btn outline-light" href="/connect#email-list">
              Stay Connected
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
