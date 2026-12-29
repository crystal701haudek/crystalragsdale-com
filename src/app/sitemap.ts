import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/data/blog";

const baseUrl = "https://www.crystalragsdale.com";

const publicPaths = [
  "/",
  "/about",
  "/confident-communication",
  "/books",
  "/community",
  "/business",
  "/connect",
  "/reflections",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = publicPaths.map((path) => ({
    url: path === "/" ? baseUrl : `${baseUrl}${path}`,
    lastModified: new Date(),
  }));

  const posts = getPublishedPosts().map((post) => ({
    url: `${baseUrl}/reflections/${post.slug}`,
    lastModified: new Date(`${post.dateIso}T00:00:00.000Z`),
  }));

  return [...pages, ...posts];
}
