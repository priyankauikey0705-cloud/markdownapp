import { useState, useEffect, useCallback, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { type Document, type ExportTemplate } from "@shared/schema";
import { EditorToolbar } from "@/components/editor-toolbar";
import { MarkdownEditor } from "@/components/markdown-editor";
import { MarkdownPreview } from "@/components/markdown-preview";
import { StatusBar } from "@/components/status-bar";
import { ExportDialog } from "@/components/export-dialog";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function Editor() {
  const { toast } = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentDocumentId, setCurrentDocumentId] = useState<string | null>(null);
  const [content, setContent] = useState("");
  const [title, setTitle] = useState("Untitled Document");
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"saved" | "saving" | "error">("saved");
  const hasCreatedInitialDoc = useRef(false);

  const { data: documents = [] } = useQuery<Document[]>({
    queryKey: ["/api/documents"],
  });

  const { data: currentDocument } = useQuery<Document>({
    queryKey: ["/api/documents", currentDocumentId],
    enabled: !!currentDocumentId,
  });

  const createDocumentMutation = useMutation({
    mutationFn: async (doc: { title: string; content: string }) => {
      return await apiRequest("POST", "/api/documents", doc);
    },
    onSuccess: (newDoc: Document) => {
      queryClient.invalidateQueries({ queryKey: ["/api/documents"] });
      setCurrentDocumentId(newDoc.id);
      toast({
        title: "Document created",
        description: "Your new document has been created successfully.",
      });
    },
  });

  const updateDocumentMutation = useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: { title: string; content: string };
    }) => {
      return await apiRequest("PUT", `/api/documents/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/documents"] });
      queryClient.invalidateQueries({
        queryKey: ["/api/documents", currentDocumentId],
      });
      setSaveStatus("saved");
    },
    onError: () => {
      setSaveStatus("error");
      toast({
        title: "Save failed",
        description: "Failed to save your document. Please try again.",
        variant: "destructive",
      });
    },
  });

  const exportDocumentMutation = useMutation({
    mutationFn: async ({
      format,
      templateId,
      customTemplate,
    }: {
      format: "pdf" | "docx";
      templateId: string;
      customTemplate?: ExportTemplate;
    }) => {
      const response = await fetch("/api/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          documentId: currentDocumentId,
          format,
          templateId,
          customTemplate,
        }),
      });

      if (!response.ok) {
        throw new Error("Export failed");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${title}.${format}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    },
    onSuccess: (_, variables) => {
      toast({
        title: "Export successful",
        description: `Your document has been exported as ${variables.format.toUpperCase()}.`,
      });
      setExportDialogOpen(false);
    },
    onError: () => {
      toast({
        title: "Export failed",
        description: "Failed to export your document. Please try again.",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (currentDocument) {
      setContent(currentDocument.content);
      setTitle(currentDocument.title);
    }
  }, [currentDocument]);

  useEffect(() => {
    if (!currentDocumentId && documents.length === 0 && !hasCreatedInitialDoc.current) {
      hasCreatedInitialDoc.current = true;
      handleNewDocument();
    } else if (!currentDocumentId && documents.length > 0) {
      setCurrentDocumentId(documents[0].id);
    }
  }, [documents, currentDocumentId]);

  useEffect(() => {
    if (!currentDocumentId) return;

    const timeoutId = setTimeout(() => {
      setSaveStatus("saving");
      updateDocumentMutation.mutate({
        id: currentDocumentId,
        data: { title, content },
      });
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [content, title, currentDocumentId]);

  const handleNewDocument = () => {
    const newTitle = `Untitled Document ${documents.length + 1}`;
    createDocumentMutation.mutate({
      title: newTitle,
      content: "# Welcome to MarkWrite\n\nStart writing your markdown here...",
    });
  };

  const handleSelectDocument = (id: string) => {
    setCurrentDocumentId(id);
  };

  const handleFormat = useCallback(
    (format: string, selection?: { start: number; end: number }) => {
      const textarea = document.querySelector(
        "[data-testid='textarea-markdown-editor']"
      ) as HTMLTextAreaElement;
      if (!textarea) return;

      const start = selection?.start ?? textarea.selectionStart;
      const end = selection?.end ?? textarea.selectionEnd;
      const selectedText = content.substring(start, end);
      let newText = "";
      let newContent = "";

      switch (format) {
        case "bold":
          newText = `**${selectedText}**`;
          break;
        case "italic":
          newText = `*${selectedText}*`;
          break;
        case "strikethrough":
          newText = `~~${selectedText}~~`;
          break;
        case "code":
          newText = `\`${selectedText}\``;
          break;
        case "h1":
          newText = `# ${selectedText}`;
          break;
        case "h2":
          newText = `## ${selectedText}`;
          break;
        case "h3":
          newText = `### ${selectedText}`;
          break;
        case "bullet":
          newText = `- ${selectedText}`;
          break;
        case "numbered":
          newText = `1. ${selectedText}`;
          break;
        case "checklist":
          newText = `- [ ] ${selectedText}`;
          break;
        case "link":
          newText = `[${selectedText}](url)`;
          break;
        case "image":
          newText = `![${selectedText}](url)`;
          break;
        case "table":
          newText = `\n| Header 1 | Header 2 |\n|----------|----------|\n| Cell 1   | Cell 2   |\n`;
          break;
        case "codeblock":
          newText = `\`\`\`\n${selectedText}\n\`\`\``;
          break;
        default:
          return;
      }

      newContent = content.substring(0, start) + newText + content.substring(end);
      setContent(newContent);

      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start, start + newText.length);
      }, 0);
    },
    [content]
  );

  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  const charCount = content.length;
  const readingTime = Math.ceil(wordCount / 200);

  const sidebarStyle = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider
      style={sidebarStyle as React.CSSProperties}
      defaultOpen={sidebarOpen}
      open={sidebarOpen}
      onOpenChange={setSidebarOpen}
    >
      <div className="flex h-screen w-full">
        <AppSidebar
          documents={documents}
          currentDocumentId={currentDocumentId}
          onNewDocument={handleNewDocument}
          onSelectDocument={handleSelectDocument}
        />
        <div className="flex flex-col flex-1 overflow-hidden">
          <EditorToolbar
            onFormat={handleFormat}
            onExport={() => {
              if (!currentDocumentId) {
                toast({
                  title: "No document selected",
                  description: "Please create or select a document to export.",
                  variant: "destructive",
                });
                return;
              }
              setExportDialogOpen(true);
            }}
            sidebarOpen={sidebarOpen}
            onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          />
          <div className="flex-1 flex overflow-hidden">
            <div className="flex-1 border-r overflow-hidden">
              <MarkdownEditor
                value={content}
                onChange={setContent}
                onFormat={handleFormat}
              />
            </div>
            <div className="flex-1 overflow-hidden bg-background">
              <MarkdownPreview content={content} />
            </div>
          </div>
          <StatusBar
            wordCount={wordCount}
            charCount={charCount}
            readingTime={readingTime}
            saveStatus={saveStatus}
          />
        </div>
      </div>

      <ExportDialog
        open={exportDialogOpen}
        onOpenChange={setExportDialogOpen}
        onExport={(format, templateId, customTemplate) => {
          if (!currentDocumentId) {
            toast({
              title: "No document selected",
              description: "Please create or select a document to export.",
              variant: "destructive",
            });
            return;
          }
          exportDocumentMutation.mutate({ format, templateId, customTemplate });
        }}
        isExporting={exportDocumentMutation.isPending}
      />
    </SidebarProvider>
  );
}
