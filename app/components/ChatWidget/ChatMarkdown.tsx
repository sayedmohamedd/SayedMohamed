"use client";

import type { ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

interface ChatMarkdownProps {
  content: string;
}

const markdownComponents: Components = {
  h1: ({ children }) => (
    <h1
      dir="auto"
      className="text-base font-bold text-white mt-3 mb-1.5 first:mt-0 leading-snug"
    >
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2
      dir="auto"
      className="text-[15px] font-semibold text-white mt-3 mb-1.5 first:mt-0 leading-snug"
    >
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3
      dir="auto"
      className="text-sm font-semibold text-white mt-2.5 mb-1 first:mt-0 leading-snug"
    >
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4
      dir="auto"
      className="text-sm font-medium text-white mt-2 mb-1 first:mt-0 leading-snug"
    >
      {children}
    </h4>
  ),
  p: ({ children }) => (
    <p
      dir="auto"
      className="leading-relaxed my-2 first:mt-0 last:mb-0 whitespace-pre-line break-words"
    >
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul
      dir="auto"
      className="list-disc list-outside ps-6 my-2 first:mt-0 last:mb-0 space-y-1.5"
    >
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol
      dir="auto"
      className="list-decimal list-outside ps-6 my-2 first:mt-0 last:mb-0 space-y-1.5"
    >
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li dir="auto" className="ps-0.5 leading-relaxed break-words [&>p]:my-0.5">
      {children}
    </li>
  ),
  a: ({ href, children }) => {
    // In an RTL bubble the bidi algorithm can reorder and split a link
    // mid-token. Every link gets its own LTR isolate, and it only breaks at a
    // clean point: an address after the @, a URL after a slash, a phone never.
    const isEmail = Boolean(href?.startsWith("mailto:"));
    const isPhone = Boolean(href?.startsWith("tel:"));
    const text = typeof children === "string" ? children : null;

    let label: ReactNode = children;

    if (text && isEmail) {
      const at = text.lastIndexOf("@");
      label =
        at > 0
          ? [text.slice(0, at), <wbr key="at" />, text.slice(at)]
          : text;
    } else if (text && !isPhone) {
      label = text.split("/").flatMap((part, index, parts) =>
        index < parts.length - 1
          ? [part, "/", <wbr key={index} />]
          : [part],
      );
    }

    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        dir="ltr"
        className={`text-[#ff85a1] hover:text-primary underline underline-offset-2 transition-colors inline-block max-w-full ${
          isPhone ? "whitespace-nowrap" : "[overflow-wrap:anywhere]"
        }`}
      >
        {label}
      </a>
    );
  },
  strong: ({ children }) => (
    <strong className="font-semibold text-white">{children}</strong>
  ),
  em: ({ children }) => <em className="italic text-gray-200">{children}</em>,
  blockquote: ({ children }) => (
    <blockquote
      dir="auto"
      className="border-s-2 border-primary ps-3 my-2 text-gray-300 italic"
    >
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-3 border-white/10" />,
  pre: ({ children }) => (
    <pre
      dir="ltr"
      className="my-2.5 p-3 rounded-xl bg-black/50 border border-white/10 overflow-x-auto max-w-full text-xs leading-relaxed text-gray-100 [&>code]:bg-transparent [&>code]:p-0 [&>code]:border-0 [&>code]:text-gray-100 [&>code]:text-xs"
    >
      {children}
    </pre>
  ),
  code: ({ children }) => (
    <code
      dir="ltr"
      className="px-1.5 py-0.5 rounded-md bg-black/40 border border-white/10 text-[#ff9eb3] font-mono text-[12.5px] break-words"
    >
      {children}
    </code>
  ),
  table: ({ children }) => (
    <div className="my-2.5 overflow-x-auto max-w-full">
      <table className="w-full border-collapse text-xs">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th
      dir="auto"
      className="border border-white/15 bg-white/5 px-2.5 py-1.5 text-start font-semibold text-white"
    >
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td
      dir="auto"
      className="border border-white/15 px-2.5 py-1.5 text-start text-gray-200"
    >
      {children}
    </td>
  ),
};

// Bare international phone numbers are not autolinked by remark-gfm, so they
// would still be split by the RTL layout. Turn them into tel: links, which the
// anchor renderer above then keeps LTR and unbreakable.
function linkifyPhoneNumbers(markdown: string): string {
  return markdown.replace(
    /(?<![\w+])(\+\d[\d\s().-]{7,}\d)(?![\w])/g,
    (match) => {
      const digits = match.replace(/[^\d]/g, "");
      return `[${match}](tel:+${digits})`;
    },
  );
}

export default function ChatMarkdown({ content }: ChatMarkdownProps) {
  return (
    <div dir="auto" className="text-sm min-w-0 break-words">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={markdownComponents}
      >
        {linkifyPhoneNumbers(content)}
      </ReactMarkdown>
    </div>
  );
}
