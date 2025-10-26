import { type ExportTemplate } from "@shared/schema";

export const defaultTemplates: ExportTemplate[] = [
  {
    id: "modern",
    name: "Modern",
    description: "Clean, contemporary design with Inter font and generous spacing",
    fontFamily: "Inter, sans-serif",
    fontSize: 11,
    lineHeight: 1.6,
    headingScale: 1.8,
    margins: {
      top: 72,
      right: 72,
      bottom: 72,
      left: 72,
    },
    colors: {
      text: "#1a1a1a",
      heading: "#0066cc",
      background: "#ffffff",
    },
  },
  {
    id: "classic",
    name: "Classic",
    description: "Traditional serif typography with elegant spacing",
    fontFamily: "Merriweather, Georgia, serif",
    fontSize: 12,
    lineHeight: 1.8,
    headingScale: 2.0,
    margins: {
      top: 90,
      right: 90,
      bottom: 90,
      left: 90,
    },
    colors: {
      text: "#2d2d2d",
      heading: "#1a1a1a",
      background: "#ffffff",
    },
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Compact, efficient layout with maximum content density",
    fontFamily: "Roboto, sans-serif",
    fontSize: 10,
    lineHeight: 1.5,
    headingScale: 1.5,
    margins: {
      top: 48,
      right: 48,
      bottom: 48,
      left: 48,
    },
    colors: {
      text: "#333333",
      heading: "#000000",
      background: "#ffffff",
    },
  },
  {
    id: "professional",
    name: "Professional",
    description: "Corporate-ready design with balanced typography",
    fontFamily: "Open Sans, sans-serif",
    fontSize: 11,
    lineHeight: 1.65,
    headingScale: 1.7,
    margins: {
      top: 60,
      right: 60,
      bottom: 60,
      left: 60,
    },
    colors: {
      text: "#262626",
      heading: "#0052a3",
      background: "#ffffff",
    },
  },
];

export function getTemplateById(id: string): ExportTemplate | undefined {
  return defaultTemplates.find((t) => t.id === id);
}
