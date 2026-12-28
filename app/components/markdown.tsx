import { createRemarkHeadings, type TocItem } from "@/app/[locale]/blog/toc";
import { Link } from "@/i18n/navigation";
import type { ComponentPropsWithoutRef, ReactElement } from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { highlight } from "sugar-high";

function createHeading(Tag: "h1" | "h2" | "h3" | "h4" | "h5" | "h6") {
  return function Heading({ children, id }: ComponentPropsWithoutRef<"h2">) {
    return (
      <Tag id={id}>
        {id && (
          <a href={`#${id}`} className="anchor" aria-label={`跳转到 ${id}`} />
        )}
        {children}
      </Tag>
    );
  };
}

const components: Components = {
  h1: createHeading("h1"),
  h2: createHeading("h2"),
  h3: createHeading("h3"),
  h4: createHeading("h4"),
  h5: createHeading("h5"),
  h6: createHeading("h6"),
  a({ href, title, children }) {
    if (!href) return <>{children}</>;
    if (href.startsWith("/") && !href.startsWith("//"))
      return (
        <Link href={href} title={title}>
          {children}
        </Link>
      );
    if (href.startsWith("#"))
      return (
        <a href={href} title={title}>
          {children}
        </a>
      );
    return (
      <a href={href} title={title} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  },
  code({ children, className }) {
    if (typeof children !== "string")
      return <code className={className}>{children}</code>;
    return (
      <code
        className={className}
        dangerouslySetInnerHTML={{ __html: highlight(children) }}
      />
    );
  },
};

export function renderMarkdown(source: string): {
  content: ReactElement;
  toc: TocItem[];
} {
  const toc: TocItem[] = [];
  // Run the synchronous parser before rendering the sidebar so both share the same heading IDs.
  const content = Markdown({
    children: source,
    components,
    skipHtml: true,
    remarkPlugins: [remarkGfm, createRemarkHeadings(toc)],
  });
  return { content, toc };
}
