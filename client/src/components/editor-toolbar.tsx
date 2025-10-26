import {
  Bold,
  Italic,
  Strikethrough,
  Code,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  CheckSquare,
  Link as LinkIcon,
  Image,
  Table,
  CodeSquare,
  Download,
  PanelLeftClose,
  PanelLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "./theme-toggle";

interface EditorToolbarProps {
  onFormat: (format: string) => void;
  onExport: () => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export function EditorToolbar({
  onFormat,
  onExport,
  sidebarOpen,
  onToggleSidebar,
}: EditorToolbarProps) {
  return (
    <div className="flex items-center gap-2 p-2 border-b bg-card/50">
      <Button
        variant="ghost"
        size="icon"
        onClick={onToggleSidebar}
        data-testid="button-toggle-sidebar"
      >
        {sidebarOpen ? (
          <PanelLeftClose className="h-4 w-4" />
        ) : (
          <PanelLeft className="h-4 w-4" />
        )}
      </Button>

      <Separator orientation="vertical" className="h-6" />

      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onFormat("bold")}
          data-testid="button-format-bold"
          title="Bold (Ctrl+B)"
        >
          <Bold className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onFormat("italic")}
          data-testid="button-format-italic"
          title="Italic (Ctrl+I)"
        >
          <Italic className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onFormat("strikethrough")}
          data-testid="button-format-strikethrough"
          title="Strikethrough"
        >
          <Strikethrough className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onFormat("code")}
          data-testid="button-format-code"
          title="Inline Code"
        >
          <Code className="h-4 w-4" />
        </Button>
      </div>

      <Separator orientation="vertical" className="h-6" />

      <div className="flex items-center gap-1">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              data-testid="button-heading-dropdown"
            >
              <Heading1 className="h-4 w-4 mr-1" />
              Heading
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem
              onClick={() => onFormat("h1")}
              data-testid="button-format-h1"
            >
              <Heading1 className="h-4 w-4 mr-2" />
              Heading 1
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onFormat("h2")}
              data-testid="button-format-h2"
            >
              <Heading2 className="h-4 w-4 mr-2" />
              Heading 2
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onFormat("h3")}
              data-testid="button-format-h3"
            >
              <Heading3 className="h-4 w-4 mr-2" />
              Heading 3
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Separator orientation="vertical" className="h-6" />

      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onFormat("bullet")}
          data-testid="button-format-bullet"
          title="Bullet List"
        >
          <List className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onFormat("numbered")}
          data-testid="button-format-numbered"
          title="Numbered List"
        >
          <ListOrdered className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onFormat("checklist")}
          data-testid="button-format-checklist"
          title="Checklist"
        >
          <CheckSquare className="h-4 w-4" />
        </Button>
      </div>

      <Separator orientation="vertical" className="h-6" />

      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onFormat("link")}
          data-testid="button-format-link"
          title="Insert Link"
        >
          <LinkIcon className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onFormat("image")}
          data-testid="button-format-image"
          title="Insert Image"
        >
          <Image className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onFormat("table")}
          data-testid="button-format-table"
          title="Insert Table"
        >
          <Table className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onFormat("codeblock")}
          data-testid="button-format-codeblock"
          title="Code Block"
        >
          <CodeSquare className="h-4 w-4" />
        </Button>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <Button
          variant="default"
          size="sm"
          onClick={onExport}
          data-testid="button-export"
        >
          <Download className="h-4 w-4 mr-2" />
          Export
        </Button>
        <ThemeToggle />
      </div>
    </div>
  );
}
