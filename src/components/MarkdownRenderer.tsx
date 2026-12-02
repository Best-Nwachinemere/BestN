"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="editorial-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children, ...props }) => {
            const safeHref =
              href &&
              (href.startsWith("https://") ||
                href.startsWith("http://") ||
                href.startsWith("/") ||
                href.startsWith("#") ||
                href.startsWith("mailto:"))
                ? href
                : "#";
            const isExternal = safeHref.startsWith("http");
            return (
              <a
                href={safeHref}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                {...props}
              >
                {children}
              </a>
            );
          },
          img: ({ src, alt }) => (
            <figure className="my-7">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src ?? ""}
                alt={alt ?? ""}
                className="mx-auto max-h-[540px] w-auto rounded-md border border-[var(--border)] object-contain"
              />
              {alt && (
                <figcaption className="mt-2 text-center font-sans text-xs text-[var(--ink-muted)]">
                  {alt}
                </figcaption>
              )}
            </figure>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
