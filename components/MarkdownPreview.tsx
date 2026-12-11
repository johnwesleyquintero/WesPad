import React, { forwardRef, useState, memo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Copy, Check } from "lucide-react";

interface MarkdownPreviewProps {
  content: string;
  fontFamily: string;
  onScroll?: (e: React.UIEvent<HTMLDivElement>) => void;
}

const CodeBlock = ({
  children,
  className,
  ...rest
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  const [isCopied, setIsCopied] = useState(false);
  const match = /language-(\w+)/.exec(className || "");
  const codeString = String(children).replace(/\n$/, "");

  const handleCopy = () => {
    navigator.clipboard.writeText(codeString);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  if (!match) {
    return (
      <code {...rest} className={className}>
        {children}
      </code>
    );
  }

  return (
    <div className="relative group my-4 rounded-lg overflow-hidden border border-border print:overflow-visible print:border-gray-300">
      <div className="flex items-center justify-between bg-surface px-4 py-2 border-b border-border print:hidden">
        <span className="text-xs text-muted font-mono lowercase">
          {match[1]}
        </span>
        <button
          onClick={handleCopy}
          className="text-muted hover:text-accent transition-colors print:hidden"
          title="Copy code"
        >
          {isCopied ? (
            <Check size={14} className="text-green-500" />
          ) : (
            <Copy size={14} />
          )}
        </button>
      </div>
      <SyntaxHighlighter
        {...rest}
        PreTag="div"
        language={match[1]}
        style={vscDarkPlus}
        customStyle={{
          background: "transparent",
          color: "#1f2937",
          margin: 0,
          padding: "0.75rem",
          fontSize: "0.85em",
          border: "none",
          borderRadius: 0,
          whiteSpace: "pre-wrap",
          overflowWrap: "anywhere",
        }}
      >
        {codeString}
      </SyntaxHighlighter>
    </div>
  );
};

export const MarkdownPreview = memo(
  forwardRef<HTMLDivElement, MarkdownPreviewProps>(
    ({ content, fontFamily, onScroll }, ref) => {
      const getFontClass = () => {
        switch (fontFamily) {
          case "sans":
            return "font-sans";
          case "serif":
            return "font-serif";
          default:
            return "font-mono";
        }
      };

      return (
        <div
          id="print-document"
          ref={ref}
          onScroll={onScroll}
          className={`w-full h-full bg-surface overflow-y-auto p-8 prose prose-neutral dark:prose-invert prose-sm sm:prose-base max-w-none transition-colors ${getFontClass()}`}
        >
          {content.trim() ? (
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code: CodeBlock,
              }}
            >
              {content}
            </ReactMarkdown>
          ) : (
            <div className="text-muted italic">
              Nothing to preview. Write something...
            </div>
          )}
        </div>
      );
    },
  ),
  (prevProps, nextProps) => {
    return (
      prevProps.content === nextProps.content &&
      prevProps.fontFamily === nextProps.fontFamily
    );
  },
);

MarkdownPreview.displayName = "MarkdownPreview";
