import { FileText, Type, Clock, CheckCircle2, AlertCircle } from "lucide-react";

interface StatusBarProps {
  wordCount: number;
  charCount: number;
  readingTime: number;
  saveStatus: "saved" | "saving" | "error";
}

export function StatusBar({
  wordCount,
  charCount,
  readingTime,
  saveStatus,
}: StatusBarProps) {
  return (
    <div className="flex items-center justify-between px-4 py-1.5 border-t bg-card/30 text-xs">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2" data-testid="stat-word-count">
          <Type className="h-3 w-3 text-muted-foreground" />
          <span className="text-muted-foreground">
            {wordCount} {wordCount === 1 ? "word" : "words"}
          </span>
        </div>
        <div className="flex items-center gap-2" data-testid="stat-char-count">
          <FileText className="h-3 w-3 text-muted-foreground" />
          <span className="text-muted-foreground">
            {charCount} {charCount === 1 ? "character" : "characters"}
          </span>
        </div>
        <div className="flex items-center gap-2" data-testid="stat-reading-time">
          <Clock className="h-3 w-3 text-muted-foreground" />
          <span className="text-muted-foreground">
            {readingTime} min read
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2" data-testid="save-status">
        {saveStatus === "saved" && (
          <>
            <CheckCircle2 className="h-3 w-3 text-green-500" />
            <span className="text-muted-foreground">All changes saved</span>
          </>
        )}
        {saveStatus === "saving" && (
          <>
            <div className="h-3 w-3 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <span className="text-muted-foreground">Saving...</span>
          </>
        )}
        {saveStatus === "error" && (
          <>
            <AlertCircle className="h-3 w-3 text-destructive" />
            <span className="text-destructive">Failed to save</span>
          </>
        )}
      </div>
    </div>
  );
}
