import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ScrollToTop } from "@/components/ScrollToTop";
import { getPostBySlug, getPublishedPosts } from "@/data/blog";

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Reflections" };
  return {
    title: post.title,
    description: post.excerpt[0],
    openGraph: {
      title: post.title,
      description: post.excerpt[0],
      images: [{ url: post.image.src, alt: post.image.alt }],
    },
  };
}

export default async function ReflectionPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const closingStart = Math.max(post.paragraphs.length - 3, 0);

  return (
    <article className="blog-article">
      <ScrollToTop />
      <div className="wrap blog-readcol">
        <div className="eyebrow">Reflections</div>
        <h1>{post.title}</h1>
        <div className="blog-meta">
          {post.byline}
          <span aria-hidden="true"> · </span>
          <time dateTime={post.dateIso}>{post.date}</time>
        </div>
        <img
          className="blog-editorial"
          src={post.image.src}
          alt={post.image.alt}
          style={{ objectPosition: post.image.position }}
        />
        <div className="blog-body">
          {post.paragraphs.map((paragraph, index) => (
            <p key={`${index}-${paragraph.slice(0, 24)}`} className={index >= closingStart ? "blog-close" : undefined}>
              {paragraph}
            </p>
          ))}
        </div>
        <blockquote className="blog-pullquote">
          This year, I’m betting on me. You don’t have to bet on me. But you can count on me.
        </blockquote>
        <div className="blog-end">
          <Link className="btn primary" href="/connect">
            Connect with Crystal
          </Link>
          <Link className="blog-back" href="/reflections">
            Reflections
          </Link>
        </div>
      </div>
    </article>
  );
}
