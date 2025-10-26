import { useState, useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { type ExportTemplate } from "@shared/schema";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface TemplateCustomizerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  template: ExportTemplate;
  onSave: (template: ExportTemplate) => void;
}

const fontFamilies = [
  "Inter, sans-serif",
  "Roboto, sans-serif",
  "Open Sans, sans-serif",
  "Lora, serif",
  "Merriweather, Georgia, serif",
  "Playfair Display, serif",
  "JetBrains Mono, monospace",
];

export function TemplateCustomizer({
  open,
  onOpenChange,
  template,
  onSave,
}: TemplateCustomizerProps) {
  const [customTemplate, setCustomTemplate] = useState<ExportTemplate>(template);

  useEffect(() => {
    setCustomTemplate(template);
  }, [template]);

  const handleSave = () => {
    onSave(customTemplate);
  };

  const handleReset = () => {
    setCustomTemplate(template);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-96 overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Customize Template</SheetTitle>
          <SheetDescription>
            Adjust typography, spacing, and colors for your export
          </SheetDescription>
        </SheetHeader>

        <div className="py-6 space-y-6">
          <Accordion type="single" collapsible defaultValue="typography">
            <AccordionItem value="typography">
              <AccordionTrigger className="text-sm font-semibold">
                Typography
              </AccordionTrigger>
              <AccordionContent className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="font-family">Font Family</Label>
                  <Select
                    value={customTemplate.fontFamily}
                    onValueChange={(value) =>
                      setCustomTemplate({ ...customTemplate, fontFamily: value })
                    }
                  >
                    <SelectTrigger id="font-family" data-testid="select-font-family">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {fontFamilies.map((font) => (
                        <SelectItem key={font} value={font}>
                          {font.split(",")[0]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="font-size">
                    Font Size: {customTemplate.fontSize}pt
                  </Label>
                  <Slider
                    id="font-size"
                    min={8}
                    max={16}
                    step={0.5}
                    value={[customTemplate.fontSize]}
                    onValueChange={([value]) =>
                      setCustomTemplate({ ...customTemplate, fontSize: value })
                    }
                    data-testid="slider-font-size"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="line-height">
                    Line Height: {customTemplate.lineHeight.toFixed(2)}
                  </Label>
                  <Slider
                    id="line-height"
                    min={1.2}
                    max={2.0}
                    step={0.1}
                    value={[customTemplate.lineHeight]}
                    onValueChange={([value]) =>
                      setCustomTemplate({ ...customTemplate, lineHeight: value })
                    }
                    data-testid="slider-line-height"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="heading-scale">
                    Heading Scale: {customTemplate.headingScale.toFixed(1)}x
                  </Label>
                  <Slider
                    id="heading-scale"
                    min={1.2}
                    max={2.5}
                    step={0.1}
                    value={[customTemplate.headingScale]}
                    onValueChange={([value]) =>
                      setCustomTemplate({ ...customTemplate, headingScale: value })
                    }
                    data-testid="slider-heading-scale"
                  />
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="spacing">
              <AccordionTrigger className="text-sm font-semibold">
                Margins & Spacing
              </AccordionTrigger>
              <AccordionContent className="space-y-4 pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="margin-top">Top</Label>
                    <Input
                      id="margin-top"
                      type="number"
                      value={customTemplate.margins.top}
                      onChange={(e) =>
                        setCustomTemplate({
                          ...customTemplate,
                          margins: {
                            ...customTemplate.margins,
                            top: Number(e.target.value),
                          },
                        })
                      }
                      data-testid="input-margin-top"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="margin-right">Right</Label>
                    <Input
                      id="margin-right"
                      type="number"
                      value={customTemplate.margins.right}
                      onChange={(e) =>
                        setCustomTemplate({
                          ...customTemplate,
                          margins: {
                            ...customTemplate.margins,
                            right: Number(e.target.value),
                          },
                        })
                      }
                      data-testid="input-margin-right"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="margin-bottom">Bottom</Label>
                    <Input
                      id="margin-bottom"
                      type="number"
                      value={customTemplate.margins.bottom}
                      onChange={(e) =>
                        setCustomTemplate({
                          ...customTemplate,
                          margins: {
                            ...customTemplate.margins,
                            bottom: Number(e.target.value),
                          },
                        })
                      }
                      data-testid="input-margin-bottom"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="margin-left">Left</Label>
                    <Input
                      id="margin-left"
                      type="number"
                      value={customTemplate.margins.left}
                      onChange={(e) =>
                        setCustomTemplate({
                          ...customTemplate,
                          margins: {
                            ...customTemplate.margins,
                            left: Number(e.target.value),
                          },
                        })
                      }
                      data-testid="input-margin-left"
                    />
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="colors">
              <AccordionTrigger className="text-sm font-semibold">
                Colors
              </AccordionTrigger>
              <AccordionContent className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="color-text">Text Color</Label>
                  <div className="flex gap-2">
                    <Input
                      id="color-text"
                      type="color"
                      value={customTemplate.colors.text}
                      onChange={(e) =>
                        setCustomTemplate({
                          ...customTemplate,
                          colors: {
                            ...customTemplate.colors,
                            text: e.target.value,
                          },
                        })
                      }
                      className="w-16 h-10 p-1"
                      data-testid="input-color-text"
                    />
                    <Input
                      type="text"
                      value={customTemplate.colors.text}
                      onChange={(e) =>
                        setCustomTemplate({
                          ...customTemplate,
                          colors: {
                            ...customTemplate.colors,
                            text: e.target.value,
                          },
                        })
                      }
                      className="flex-1"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="color-heading">Heading Color</Label>
                  <div className="flex gap-2">
                    <Input
                      id="color-heading"
                      type="color"
                      value={customTemplate.colors.heading}
                      onChange={(e) =>
                        setCustomTemplate({
                          ...customTemplate,
                          colors: {
                            ...customTemplate.colors,
                            heading: e.target.value,
                          },
                        })
                      }
                      className="w-16 h-10 p-1"
                      data-testid="input-color-heading"
                    />
                    <Input
                      type="text"
                      value={customTemplate.colors.heading}
                      onChange={(e) =>
                        setCustomTemplate({
                          ...customTemplate,
                          colors: {
                            ...customTemplate.colors,
                            heading: e.target.value,
                          },
                        })
                      }
                      className="flex-1"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="color-background">Background Color</Label>
                  <div className="flex gap-2">
                    <Input
                      id="color-background"
                      type="color"
                      value={customTemplate.colors.background}
                      onChange={(e) =>
                        setCustomTemplate({
                          ...customTemplate,
                          colors: {
                            ...customTemplate.colors,
                            background: e.target.value,
                          },
                        })
                      }
                      className="w-16 h-10 p-1"
                      data-testid="input-color-background"
                    />
                    <Input
                      type="text"
                      value={customTemplate.colors.background}
                      onChange={(e) =>
                        setCustomTemplate({
                          ...customTemplate,
                          colors: {
                            ...customTemplate.colors,
                            background: e.target.value,
                          },
                        })
                      }
                      className="flex-1"
                    />
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        <SheetFooter className="gap-2">
          <Button
            variant="outline"
            onClick={handleReset}
            data-testid="button-reset-template"
          >
            Reset
          </Button>
          <Button onClick={handleSave} data-testid="button-save-template">
            Apply
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
