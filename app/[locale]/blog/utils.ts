import { fetchDavoraContent, fetchDavoraEntries } from "@/lib/api/davora";
import { cache } from "react";

type PostSummary = {
  slug: string;
  title: string;
  publishedAt: string;
  modifiedAt: string;
  contentUrl: string;
};
type BlogPost = PostSummary & { content: string };

export const getBlogPosts = cache(async (): Promise<PostSummary[]> => {
  const posts = new Map<string, PostSummary>();
  const items = await fetchDavoraEntries();
  for (const item of items) {
    // Davora may serve Markdown as application/octet-stream.
    if (item.kind !== "file" || !/\.(md|markdown)$/i.test(item.name)) continue;
    const slug = item.name.slice(0, item.name.lastIndexOf("."));
    if (!slug.trim() || slug === "." || slug === ".." || /[/\\]/.test(slug))
      continue;
    if (posts.has(slug)) throw new Error(`Duplicate article slug: ${slug}`);
    if (!item.contentUrl)
      throw new Error(`Missing content URL for ${item.name}`);
    parsePublishedAt(item.createdAt);
    parsePublishedAt(item.modifiedAt);
    posts.set(slug, {
      slug,
      title: slug,
      publishedAt: item.createdAt,
      modifiedAt: item.modifiedAt,
      contentUrl: item.contentUrl,
    });
  }
  return [...posts.values()].sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  );
});

/**
 * Next.js may hand route params to pages and metadata in different forms:
 * the page receives the raw (still URL-encoded) segment while metadata and
 * image routes receive it decoded. Normalize so slugs with spaces or
 * non-ASCII characters resolve no matter which form is passed in.
 */
export function decodeBlogSlug(slug: string): string {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}

export const getBlogPost = cache(
  async (slug: string): Promise<BlogPost | null> => {
    const decodedSlug = decodeBlogSlug(slug);
    const post = (await getBlogPosts()).find(
      (item) => item.slug === decodedSlug,
    );
    if (!post) return null;
    const content = await fetchDavoraContent(post.contentUrl);
    return content === null ? null : { ...post, content };
  },
);

export function parsePublishedAt(value: string) {
  if (
    !/^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(value) ||
    new Date(value.slice(0, 10)).toJSON()?.slice(0, 10) !== value.slice(0, 10)
  ) {
    throw new Error(`Invalid publishedAt value: ${value}`);
  }
  const normalizedValue = value.includes("T")
    ? value
    : `${value}T00:00:00.000Z`;

  const date = new Date(normalizedValue);

  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid publishedAt value: ${value}`);
  }

  return date;
}

export const publishedDateFormat = {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
} as const;
