import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  convertInchesToTwip,
} from "docx";
import { getTemplateById } from "../client/src/lib/export-templates";
import { type ExportTemplate } from "@shared/schema";

export async function generateDOCX(
  markdown: string,
  title: string,
  template: Partial<ExportTemplate> & { id: string }
): Promise<Buffer> {
  const fullTemplate = template.fontFamily
    ? (template as ExportTemplate)
    : getTemplateById(template.id) || getTemplateById("modern")!;

  const fontFamily = fullTemplate.fontFamily.split(",")[0].replace(/['"]/g, "");
  const fontSize = fullTemplate.fontSize * 2;
  const headingScale = fullTemplate.headingScale;

  const textColor = fullTemplate.colors.text.replace("#", "");
  const headingColor = fullTemplate.colors.heading.replace("#", "");
  const backgroundColor = fullTemplate.colors.background.replace("#", "");

  const lines = markdown.split("\n");
  const paragraphs: Paragraph[] = [];

  let inCodeBlock = false;
  let listCounter = 1;

  for (const line of lines) {
    const trimmedLine = line.trim();

    if (trimmedLine.startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }

    if (inCodeBlock) {
      paragraphs.push(
        new Paragraph({
          text: line,
          font: "Courier New",
          size: fontSize - 2,
          shading: {
            fill: "F5F5F5",
          },
        })
      );
      continue;
    }

    if (trimmedLine.startsWith("# ")) {
      const text = trimmedLine.substring(2);
      paragraphs.push(
        new Paragraph({
          text,
          heading: HeadingLevel.HEADING_1,
          font: fontFamily,
          size: fontSize * headingScale,
          bold: true,
          color: headingColor,
          spacing: { before: 240, after: 120 },
        })
      );
      listCounter = 1;
    } else if (trimmedLine.startsWith("## ")) {
      const text = trimmedLine.substring(3);
      paragraphs.push(
        new Paragraph({
          text,
          heading: HeadingLevel.HEADING_2,
          font: fontFamily,
          size: fontSize * (headingScale * 0.85),
          bold: true,
          color: headingColor,
          spacing: { before: 200, after: 100 },
        })
      );
      listCounter = 1;
    } else if (trimmedLine.startsWith("### ")) {
      const text = trimmedLine.substring(4);
      paragraphs.push(
        new Paragraph({
          text,
          heading: HeadingLevel.HEADING_3,
          font: fontFamily,
          size: fontSize * (headingScale * 0.7),
          bold: true,
          color: headingColor,
          spacing: { before: 160, after: 80 },
        })
      );
      listCounter = 1;
    } else if (trimmedLine.startsWith("- ") || trimmedLine.startsWith("* ")) {
      const text = trimmedLine.substring(2);
      paragraphs.push(
        new Paragraph({
          text,
          font: fontFamily,
          size: fontSize,
          color: textColor,
          bullet: {
            level: 0,
          },
          spacing: { before: 60, after: 60 },
        })
      );
      listCounter = 1;
    } else if (trimmedLine.match(/^\d+\.\s/)) {
      const text = trimmedLine.replace(/^\d+\.\s/, "");
      paragraphs.push(
        new Paragraph({
          text,
          font: fontFamily,
          size: fontSize,
          color: textColor,
          numbering: {
            reference: "default-numbering",
            level: 0,
          },
          spacing: { before: 60, after: 60 },
        })
      );
      listCounter++;
    } else if (trimmedLine.startsWith(">")) {
      const text = trimmedLine.substring(1).trim();
      paragraphs.push(
        new Paragraph({
          text,
          font: fontFamily,
          size: fontSize,
          color: textColor,
          italics: true,
          indent: {
            left: convertInchesToTwip(0.5),
          },
          border: {
            left: {
              color: "CCCCCC",
              space: 1,
              style: "single",
              size: 6,
            },
          },
          spacing: { before: 60, after: 60 },
        })
      );
      listCounter = 1;
    } else if (trimmedLine.length > 0) {
      const textRuns = parseInlineFormatting(trimmedLine, fontFamily, fontSize, textColor);
      paragraphs.push(
        new Paragraph({
          children: textRuns,
          spacing: { before: 60, after: 60 },
        })
      );
      listCounter = 1;
    } else {
      paragraphs.push(new Paragraph({ text: "" }));
      listCounter = 1;
    }
  }

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: convertInchesToTwip(fullTemplate.margins.top / 72),
              right: convertInchesToTwip(fullTemplate.margins.right / 72),
              bottom: convertInchesToTwip(fullTemplate.margins.bottom / 72),
              left: convertInchesToTwip(fullTemplate.margins.left / 72),
            },
          },
        },
        children: paragraphs,
      },
    ],
    numbering: {
      config: [
        {
          reference: "default-numbering",
          levels: [
            {
              level: 0,
              format: "decimal",
              text: "%1.",
              alignment: AlignmentType.LEFT,
            },
          ],
        },
      ],
    },
  });

  return await Packer.toBuffer(doc);
}

function parseInlineFormatting(
  text: string,
  fontFamily: string,
  fontSize: number,
  textColor: string
): TextRun[] {
  const runs: TextRun[] = [];
  let currentText = "";
  let i = 0;

  while (i < text.length) {
    if (text.substring(i, i + 2) === "**") {
      if (currentText) {
        runs.push(new TextRun({ text: currentText, font: fontFamily, size: fontSize, color: textColor }));
        currentText = "";
      }
      i += 2;
      let boldText = "";
      while (i < text.length && text.substring(i, i + 2) !== "**") {
        boldText += text[i];
        i++;
      }
      runs.push(
        new TextRun({ text: boldText, bold: true, font: fontFamily, size: fontSize, color: textColor })
      );
      i += 2;
    } else if (text[i] === "*") {
      if (currentText) {
        runs.push(new TextRun({ text: currentText, font: fontFamily, size: fontSize, color: textColor }));
        currentText = "";
      }
      i++;
      let italicText = "";
      while (i < text.length && text[i] !== "*") {
        italicText += text[i];
        i++;
      }
      runs.push(
        new TextRun({ text: italicText, italics: true, font: fontFamily, size: fontSize, color: textColor })
      );
      i++;
    } else if (text[i] === "`") {
      if (currentText) {
        runs.push(new TextRun({ text: currentText, font: fontFamily, size: fontSize, color: textColor }));
        currentText = "";
      }
      i++;
      let codeText = "";
      while (i < text.length && text[i] !== "`") {
        codeText += text[i];
        i++;
      }
      runs.push(
        new TextRun({
          text: codeText,
          font: "Courier New",
          size: fontSize - 2,
          shading: { fill: "F5F5F5" },
          color: textColor,
        })
      );
      i++;
    } else if (text.substring(i, i + 2) === "~~") {
      if (currentText) {
        runs.push(new TextRun({ text: currentText, font: fontFamily, size: fontSize, color: textColor }));
        currentText = "";
      }
      i += 2;
      let strikeText = "";
      while (i < text.length && text.substring(i, i + 2) !== "~~") {
        strikeText += text[i];
        i++;
      }
      runs.push(
        new TextRun({ text: strikeText, strike: true, font: fontFamily, size: fontSize, color: textColor })
      );
      i += 2;
    } else if (text[i] === "[") {
      const linkMatch = text.substring(i).match(/^\[(.*?)\]\((.*?)\)/);
      if (linkMatch) {
        if (currentText) {
          runs.push(new TextRun({ text: currentText, font: fontFamily, size: fontSize, color: textColor }));
          currentText = "";
        }
        runs.push(
          new TextRun({
            text: linkMatch[1],
            font: fontFamily,
            size: fontSize,
            color: "0066CC",
            underline: {},
          })
        );
        i += linkMatch[0].length;
      } else {
        currentText += text[i];
        i++;
      }
    } else {
      currentText += text[i];
      i++;
    }
  }

  if (currentText) {
    runs.push(new TextRun({ text: currentText, font: fontFamily, size: fontSize, color: textColor }));
  }

  return runs.length > 0 ? runs : [new TextRun({ text: "", font: fontFamily, size: fontSize, color: textColor })];
}
