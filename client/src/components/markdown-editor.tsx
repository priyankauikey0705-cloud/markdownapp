import { useEffect, useRef } from "react";
import { Textarea } from "@/components/ui/textarea";

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  onFormat: (format: string, selection?: { start: number; end: number }) => void;
}

export function MarkdownEditor({ value, onChange, onFormat }: MarkdownEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "b") {
        e.preventDefault();
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        onFormat("bold", { start, end });
      } else if ((e.ctrlKey || e.metaKey) && e.key === "i") {
        e.preventDefault();
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        onFormat("italic", { start, end });
      }
    };

    textarea.addEventListener("keydown", handleKeyDown);
    return () => textarea.removeEventListener("keydown", handleKeyDown);
  }, [onFormat]);

  return (
    <div className="h-full flex flex-col">
      <Textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Start writing your markdown here..."
        className="flex-1 resize-none border-0 focus-visible:ring-0 font-mono text-base leading-7 p-8"
        data-testid="textarea-markdown-editor"
      />
    </div>
  );
}
