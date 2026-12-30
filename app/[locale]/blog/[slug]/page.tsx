import { renderMarkdown } from "@/app/components/markdown";
import { ReadingProgress } from "@/app/components/reading-progress";
import { TocSidebar } from "@/app/components/sidebar";
import { blogLang, getAbsoluteUrl } from "@/lib/site";
import { Metadata } from "next";
import { getFormatter } from "next-intl/server";
import { notFound } from "next/navigation";
import {
  decodeBlogSlug,
  getBlogPost,
  getBlogPosts,
  parsePublishedAt,
  publishedDateFormat,
} from "../utils";

export const revalidate = 300;
export const dynamicParams = true;

type PostPageProps = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return (await getBlogPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug: rawSlug } = await params;
  const slug = decodeBlogSlug(rawSlug);
  const path = `/${blogLang}/blog/${encodeURIComponent(slug)}`;
  const post = await getBlogPost(slug);
  const canonicalUrl = getAbsoluteUrl(path);

  if (!post) {
    notFound();
  }

  const { title, publishedAt: publishedTime, modifiedAt: modifiedTime } = post;

  return {
    title,

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      title,
      type: "article",
      publishedTime,
      modifiedTime,
      locale: blogLang.replace("-", "_"),
      url: canonicalUrl,
    },

    twitter: {
      card: "summary_large_image",
      title,
    },
  };
}

export default async function Blog({ params }: PostPageProps) {
  const { slug: rawSlug } = await params;
  const slug = decodeBlogSlug(rawSlug);
  const post = await getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const format = await getFormatter();

  const { content, toc } = renderMarkdown(post.content);

  const path = `/${blogLang}/blog/${encodeURIComponent(slug)}`;
  const url = getAbsoluteUrl(path);

  return (
    <section id="article-reading-region" className="reading-column relative">
      <ReadingProgress targetId="article-reading-region" />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            author: {
              "@type": "Person",
              name: "Ryan Zeng",
              url: "https://github.com/ryanzen9",
            },

            headline: post.title,
            datePublished: post.publishedAt,
            dateModified: post.modifiedAt,

            inLanguage: blogLang,
            url: url,
          }).replace(/</g, "\\u003c"),
        }}
      />
      <header className="mb-6">
        <p className="mb-4 text-sm text-muted-foreground">May Rain / Writing</p>
        <h1 className="editorial-heading">{post.title}</h1>
        <time
          dateTime={post.publishedAt}
          className="editorial-meta mt-3 block font-mono tabular-nums"
        >
          {format.dateTime(
            parsePublishedAt(post.publishedAt),
            publishedDateFormat,
          )}
        </time>
      </header>
      <TocSidebar items={toc} />

      <article className="prose" lang={blogLang}>
        {content}
      </article>
    </section>
  );
}
