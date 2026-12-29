import type { Metadata } from "next";
import Link from "next/link";
import { ScrollToTop } from "@/components/ScrollToTop";
import { getPublishedPosts } from "@/data/blog";

export const metadata: Metadata = { title: "Reflections" };

export default function ReflectionsIndexPage() {
  const posts = getPublishedPosts();

  return (
    <>
      <ScrollToTop />
      <section
        style={{ background: "linear-gradient(120deg,var(--blush),var(--ivory) 60%,var(--skypale))", padding: "56px 0" }}
      >
        <div className="wrap center-hero">
          <div className="eyebrow">Personal Reflections</div>
          <h1 style={{ fontSize: 52, marginTop: 8 }}>Let’s keep growing together.</h1>
        </div>
      </section>
      <section>
        <div className="wrap blog-index">
          {posts.map((post) => (
            <article className="blog-card" key={post.slug}>
              <img
                className="blog-card-image"
                src={post.image.src}
                alt={post.image.alt}
                style={{ objectPosition: post.image.position }}
              />
              <div className="blog-meta">
                {post.date} · {post.byline}
              </div>
              <h2>
                <Link href={`/reflections/${post.slug}`}>{post.title}</Link>
              </h2>
              {post.excerpt.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <Link className="blog-read" href={`/reflections/${post.slug}`}>
                Read Full Post →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
