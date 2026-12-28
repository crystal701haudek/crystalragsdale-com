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
  if (!post) return { title: "Personal Reflections" };
  return { title: post.title, description: post.excerpt[0] };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const closingStart = Math.max(post.paragraphs.length - 3, 0);

  return (
    <article className="blog-article">
      <ScrollToTop />
      <div className="wrap blog-readcol">
        <div className="eyebrow">Personal Reflections</div>
        <h1>{post.title}</h1>
        <div className="blog-meta">
          {post.byline}
          <span aria-hidden="true"> · </span>
          <time dateTime={post.dateIso}>{post.date}</time>
        </div>
        <div className="blog-body">
          {post.paragraphs.map((paragraph, index) => (
            <p key={`${index}-${paragraph.slice(0, 24)}`} className={index >= closingStart ? "blog-close" : undefined}>
              {paragraph}
            </p>
          ))}
        </div>
        <div className="blog-end">
          <Link className="btn primary" href="/connect">
            Connect with Crystal
          </Link>
          <Link className="blog-back" href="/books">
            Books &amp; Inspiration
          </Link>
        </div>
      </div>
    </article>
  );
}
