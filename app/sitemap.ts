import { blogLang, siteUrl } from "@/lib/site";
import { getBlogPosts } from "./[locale]/blog/utils";
import { routes as appRouters } from "./routes";

export const revalidate = 300;

export default async function sitemap() {
  const routes = Object.keys(appRouters).map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date().toISOString().split("T")[0],
    priority: 0.7,
  }));

  const blogs = (await getBlogPosts()).map((post) => ({
    url: `${siteUrl}/${blogLang}/blog/${encodeURIComponent(post.slug)}`,
    lastModified: post.modifiedAt,
    priority: 0.9,
  }));

  return [...routes, ...blogs];
}
