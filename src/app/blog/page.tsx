import type { Metadata } from "next";
import Link from "next/link";
import { ScrollToTop } from "@/components/ScrollToTop";
import { getPublishedPosts } from "@/data/blog";

export const metadata: Metadata = { title: "Personal Reflections" };

export default function BlogIndexPage() {
  const posts = getPublishedPosts();

  return (
    <>
      <ScrollToTop />
      <section
        style={{ background: "linear-gradient(120deg,var(--blush),var(--ivory) 60%,var(--skypale))", padding: "56px 0" }}
      >
        <div className="wrap center-hero">
          <div className="eyebrow">Personal Reflections · The Blog</div>
          <h1 style={{ fontSize: 52, marginTop: 8 }}>Let’s keep growing together.</h1>
        </div>
      </section>
      <section>
        <div className="wrap blog-index">
          {posts.map((post) => (
            <article className="blog-card" key={post.slug}>
              <div className="blog-meta">
                {post.date} · {post.byline}
              </div>
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              {post.excerpt.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <Link className="blog-read" href={`/blog/${post.slug}`}>
                Read Full Post →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
