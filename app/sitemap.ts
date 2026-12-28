import { blogLang } from "@/lib/site";
import { getBlogPosts } from "./[locale]/blog/utils";
import { routes as appRouters } from "./routes";

export const revalidate = 300;

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

export default async function sitemap() {
  const routes = Object.keys(appRouters).map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split("T")[0],
    priority: 0.7,
  }));

  const blogs = (await getBlogPosts()).map((post) => ({
    url: `${baseUrl}/${blogLang}/blog/${encodeURIComponent(post.slug)}`,
    lastModified: post.modifiedAt,
    priority: 0.9,
  }));

  return [...routes, ...blogs];
}
