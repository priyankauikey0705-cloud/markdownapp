import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, FileType, Settings } from "lucide-react";
import { defaultTemplates } from "@/lib/export-templates";
import { type ExportTemplate } from "@shared/schema";
import { TemplateCustomizer } from "./template-customizer";

interface ExportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onExport: (format: "pdf" | "docx", templateId: string, customTemplate?: ExportTemplate) => void;
  isExporting: boolean;
}

export function ExportDialog({
  open,
  onOpenChange,
  onExport,
  isExporting,
}: ExportDialogProps) {
  const [selectedFormat, setSelectedFormat] = useState<"pdf" | "docx">("pdf");
  const [selectedTemplate, setSelectedTemplate] = useState(defaultTemplates[0]);
  const [showCustomizer, setShowCustomizer] = useState(false);
  const [customTemplate, setCustomTemplate] = useState<ExportTemplate | undefined>();

  const handleExport = () => {
    onExport(selectedFormat, selectedTemplate.id, customTemplate);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">Export Document</DialogTitle>
            <DialogDescription>
              Choose your export format and style template
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div>
              <h3 className="text-sm font-semibold mb-3">Export Format</h3>
              <div className="flex gap-3">
                <Card
                  className={`flex-1 p-4 cursor-pointer transition-all hover-elevate ${
                    selectedFormat === "pdf"
                      ? "ring-2 ring-primary"
                      : ""
                  }`}
                  onClick={() => setSelectedFormat("pdf")}
                  data-testid="card-format-pdf"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-8 w-8 text-destructive" />
                    <div>
                      <h4 className="font-medium">PDF</h4>
                      <p className="text-xs text-muted-foreground">
                        Portable Document Format
                      </p>
                    </div>
                  </div>
                </Card>
                <Card
                  className={`flex-1 p-4 cursor-pointer transition-all hover-elevate ${
                    selectedFormat === "docx"
                      ? "ring-2 ring-primary"
                      : ""
                  }`}
                  onClick={() => setSelectedFormat("docx")}
                  data-testid="card-format-docx"
                >
                  <div className="flex items-center gap-3">
                    <FileType className="h-8 w-8 text-primary" />
                    <div>
                      <h4 className="font-medium">DOCX</h4>
                      <p className="text-xs text-muted-foreground">
                        Microsoft Word Document
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold">Style Template</h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowCustomizer(true)}
                  data-testid="button-customize-template"
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Customize
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {defaultTemplates.map((template) => (
                  <Card
                    key={template.id}
                    className={`p-4 cursor-pointer transition-all hover-elevate ${
                      selectedTemplate.id === template.id
                        ? "ring-2 ring-primary"
                        : ""
                    }`}
                    onClick={() => setSelectedTemplate(template)}
                    data-testid={`card-template-${template.id}`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between">
                        <h4 className="font-medium">{template.name}</h4>
                        {customTemplate?.id === template.id && (
                          <Badge variant="secondary" className="text-xs">
                            Custom
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {template.description}
                      </p>
                      <div className="pt-2 border-t">
                        <div className="flex flex-wrap gap-1">
                          <Badge variant="outline" className="text-xs">
                            {template.fontFamily.split(",")[0]}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {template.fontSize}pt
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isExporting}
              data-testid="button-cancel-export"
            >
              Cancel
            </Button>
            <Button
              onClick={handleExport}
              disabled={isExporting}
              data-testid="button-confirm-export"
            >
              {isExporting ? "Exporting..." : `Export as ${selectedFormat.toUpperCase()}`}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <TemplateCustomizer
        open={showCustomizer}
        onOpenChange={setShowCustomizer}
        template={customTemplate || selectedTemplate}
        onSave={(template) => {
          setCustomTemplate(template);
          setShowCustomizer(false);
        }}
      />
    </>
  );
}
