"use client";

import ReactMarkdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";

export function MarkdownRenderer({ content }: { content: string }) {
  return (
    <div className="editorial-prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkBreaks]}
        components={{
          a: ({ href, children, ...props }) => {
            let normalized = (href ?? "").trim();
            if (/^www\./i.test(normalized)) {
              normalized = `https://${normalized}`;
            }
            const safeHref =
              normalized &&
              (normalized.startsWith("https://") ||
                normalized.startsWith("http://") ||
                normalized.startsWith("/") ||
                normalized.startsWith("#") ||
                normalized.startsWith("mailto:"))
                ? normalized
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
