import { getBlogPosts } from "@/app/[locale]/blog/utils";
import { blogLang, siteUrl } from "@/lib/site";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export async function GET() {
  const allBlogs = await getBlogPosts();
  const itemsXml = allBlogs
    .map(
      (post) =>
        `<item>
          <title>${escapeXml(post.title)}</title>
          <link>${siteUrl}/${blogLang}/blog/${encodeURIComponent(post.slug)}</link>
          <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
        </item>`,
    )
    .join("\n");

  const rssFeed = `<?xml version="1.0" encoding="UTF-8" ?>
  <rss version="2.0">
    <channel>
        <title>May Rain</title>
        <link>${siteUrl}</link>
        <description>May Rain a Personal Blog</description>
        ${itemsXml}
    </channel>
  </rss>`;

  return new Response(rssFeed, {
    headers: {
      "Content-Type": "text/xml",
    },
  });
}
