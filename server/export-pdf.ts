import { jsPDF } from "jspdf";
import { getTemplateById } from "../client/src/lib/export-templates";
import { type ExportTemplate } from "@shared/schema";

export async function generatePDF(
  markdown: string,
  title: string,
  template: Partial<ExportTemplate> & { id: string }
): Promise<Uint8Array> {
  const fullTemplate = template.fontFamily
    ? (template as ExportTemplate)
    : getTemplateById(template.id) || getTemplateById("modern")!;

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "pt",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margins = fullTemplate.margins;

  const bgColor = hexToRgb(fullTemplate.colors.background);
  if (bgColor && fullTemplate.colors.background !== "#ffffff") {
    doc.setFillColor(bgColor.r, bgColor.g, bgColor.b);
    doc.rect(0, 0, pageWidth, pageHeight, "F");
  }

  let yPosition = margins.top;
  const maxWidth = pageWidth - margins.left - margins.right;

  const fontSize = fullTemplate.fontSize;
  const lineHeight = fullTemplate.lineHeight;
  const headingScale = fullTemplate.headingScale;

  const textColor = hexToRgb(fullTemplate.colors.text);
  const headingColor = hexToRgb(fullTemplate.colors.heading);

  const lines = markdown.split("\n");

  for (const line of lines) {
    if (yPosition > pageHeight - margins.bottom) {
      doc.addPage();
      if (bgColor && fullTemplate.colors.background !== "#ffffff") {
        doc.setFillColor(bgColor.r, bgColor.g, bgColor.b);
        doc.rect(0, 0, pageWidth, pageHeight, "F");
      }
      yPosition = margins.top;
    }

    const trimmedLine = line.trim();

    if (trimmedLine.startsWith("# ")) {
      doc.setFontSize(fontSize * headingScale);
      doc.setFont("helvetica", "bold");
      if (headingColor) {
        doc.setTextColor(headingColor.r, headingColor.g, headingColor.b);
      }
      const text = trimmedLine.substring(2);
      const wrappedText = doc.splitTextToSize(text, maxWidth);
      doc.text(wrappedText, margins.left, yPosition);
      yPosition += (fontSize * headingScale * lineHeight * wrappedText.length) + 10;
    } else if (trimmedLine.startsWith("## ")) {
      doc.setFontSize(fontSize * (headingScale * 0.85));
      doc.setFont("helvetica", "bold");
      if (headingColor) {
        doc.setTextColor(headingColor.r, headingColor.g, headingColor.b);
      }
      const text = trimmedLine.substring(3);
      const wrappedText = doc.splitTextToSize(text, maxWidth);
      doc.text(wrappedText, margins.left, yPosition);
      yPosition += (fontSize * headingScale * 0.85 * lineHeight * wrappedText.length) + 8;
    } else if (trimmedLine.startsWith("### ")) {
      doc.setFontSize(fontSize * (headingScale * 0.7));
      doc.setFont("helvetica", "bold");
      if (headingColor) {
        doc.setTextColor(headingColor.r, headingColor.g, headingColor.b);
      }
      const text = trimmedLine.substring(4);
      const wrappedText = doc.splitTextToSize(text, maxWidth);
      doc.text(wrappedText, margins.left, yPosition);
      yPosition += (fontSize * headingScale * 0.7 * lineHeight * wrappedText.length) + 6;
    } else if (trimmedLine.startsWith("- ") || trimmedLine.startsWith("* ")) {
      doc.setFontSize(fontSize);
      doc.setFont("helvetica", "normal");
      if (textColor) {
        doc.setTextColor(textColor.r, textColor.g, textColor.b);
      }
      const text = "• " + trimmedLine.substring(2);
      const wrappedText = doc.splitTextToSize(text, maxWidth - 20);
      doc.text(wrappedText, margins.left + 10, yPosition);
      yPosition += fontSize * lineHeight * wrappedText.length;
    } else if (trimmedLine.match(/^\d+\.\s/)) {
      doc.setFontSize(fontSize);
      doc.setFont("helvetica", "normal");
      if (textColor) {
        doc.setTextColor(textColor.r, textColor.g, textColor.b);
      }
      const wrappedText = doc.splitTextToSize(trimmedLine, maxWidth - 20);
      doc.text(wrappedText, margins.left + 10, yPosition);
      yPosition += fontSize * lineHeight * wrappedText.length;
    } else if (trimmedLine.startsWith(">")) {
      doc.setFontSize(fontSize);
      doc.setFont("helvetica", "italic");
      if (textColor) {
        const lighterColor = {
          r: Math.min(255, textColor.r + 50),
          g: Math.min(255, textColor.g + 50),
          b: Math.min(255, textColor.b + 50),
        };
        doc.setTextColor(lighterColor.r, lighterColor.g, lighterColor.b);
      }
      const text = trimmedLine.substring(1).trim();
      const wrappedText = doc.splitTextToSize(text, maxWidth - 30);
      doc.setDrawColor(200, 200, 200);
      doc.line(margins.left, yPosition - 5, margins.left, yPosition + (fontSize * lineHeight * wrappedText.length));
      doc.text(wrappedText, margins.left + 20, yPosition);
      yPosition += fontSize * lineHeight * wrappedText.length + 5;
    } else if (trimmedLine.startsWith("```")) {
      continue;
    } else if (trimmedLine.length > 0) {
      doc.setFontSize(fontSize);
      doc.setFont("helvetica", "normal");
      if (textColor) {
        doc.setTextColor(textColor.r, textColor.g, textColor.b);
      }
      let cleanText = trimmedLine
        .replace(/\*\*(.*?)\*\*/g, "$1")
        .replace(/\*(.*?)\*/g, "$1")
        .replace(/\[(.*?)\]\(.*?\)/g, "$1")
        .replace(/`(.*?)`/g, "$1")
        .replace(/~~(.*?)~~/g, "$1");
      const wrappedText = doc.splitTextToSize(cleanText, maxWidth);
      doc.text(wrappedText, margins.left, yPosition);
      yPosition += fontSize * lineHeight * wrappedText.length;
    } else {
      yPosition += fontSize * lineHeight * 0.5;
    }
  }

  return doc.output("arraybuffer");
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}
