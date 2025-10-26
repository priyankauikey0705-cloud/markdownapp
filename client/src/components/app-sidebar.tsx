import { FileText, Plus, Search, Settings } from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { type Document } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

interface AppSidebarProps {
  documents: Document[];
  currentDocumentId: string | null;
  onNewDocument: () => void;
  onSelectDocument: (id: string) => void;
}

export function AppSidebar({
  documents,
  currentDocumentId,
  onNewDocument,
  onSelectDocument,
}: AppSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDocuments = documents.filter((doc) =>
    doc.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-semibold">Documents</h2>
          <Button
            size="icon"
            variant="default"
            onClick={onNewDocument}
            data-testid="button-new-document"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
            data-testid="input-search-documents"
          />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Recent Documents</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {filteredDocuments.length === 0 ? (
                <div className="px-3 py-8 text-center">
                  <FileText className="mx-auto h-12 w-12 text-muted-foreground/50" />
                  <p className="mt-2 text-sm text-muted-foreground">
                    {searchQuery ? "No documents found" : "No documents yet"}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {searchQuery ? "Try a different search" : "Create your first document"}
                  </p>
                </div>
              ) : (
                filteredDocuments.map((doc) => (
                  <SidebarMenuItem key={doc.id}>
                    <SidebarMenuButton
                      onClick={() => onSelectDocument(doc.id)}
                      isActive={currentDocumentId === doc.id}
                      data-testid={`button-document-${doc.id}`}
                      className="flex flex-col items-start gap-1 h-auto py-3"
                    >
                      <div className="flex items-center gap-2 w-full">
                        <FileText className="h-4 w-4 flex-shrink-0" />
                        <span className="truncate font-medium text-sm">
                          {doc.title || "Untitled Document"}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground ml-6">
                        {formatDistanceToNow(new Date(doc.updatedAt), {
                          addSuffix: true,
                        })}
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
