import type { MetadataRoute } from "next";

import { blogPosts } from "./lib/blog";
import { pagePaths, siteUrl } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const blogPaths = ["/blog", ...blogPosts.map((post) => `/blog/${post.slug}`)];
  const allPaths = [...pagePaths, ...blogPaths];

  return allPaths.map((path, index) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: index === 0 ? "weekly" : "monthly",
    priority: index === 0 ? 1 : 0.8,
  }));
}
