import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";

interface MarkdownPreviewProps {
  content: string;
}

export function MarkdownPreview({ content }: MarkdownPreviewProps) {
  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-4xl mx-auto p-12">
        <article
          className="prose prose-slate dark:prose-invert max-w-none"
          data-testid="markdown-preview"
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw, rehypeSanitize]}
          >
            {content || "*Preview will appear here as you type...*"}
          </ReactMarkdown>
        </article>
      </div>
    </div>
  );
}
