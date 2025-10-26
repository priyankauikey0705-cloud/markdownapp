import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertDocumentSchema, exportRequestSchema } from "@shared/schema";
import { generatePDF } from "./export-pdf";
import { generateDOCX } from "./export-docx";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/documents", async (req, res) => {
    try {
      const documents = await storage.getDocuments();
      res.json(documents);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch documents" });
    }
  });

  app.get("/api/documents/:id", async (req, res) => {
    try {
      const document = await storage.getDocument(req.params.id);
      if (!document) {
        return res.status(404).json({ error: "Document not found" });
      }
      res.json(document);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch document" });
    }
  });

  app.post("/api/documents", async (req, res) => {
    try {
      const validatedData = insertDocumentSchema.parse(req.body);
      const document = await storage.createDocument(validatedData);
      res.status(201).json(document);
    } catch (error) {
      res.status(400).json({ error: "Invalid document data" });
    }
  });

  app.put("/api/documents/:id", async (req, res) => {
    try {
      const validatedData = insertDocumentSchema.partial().parse(req.body);
      const document = await storage.updateDocument(req.params.id, validatedData);
      if (!document) {
        return res.status(404).json({ error: "Document not found" });
      }
      res.json(document);
    } catch (error) {
      res.status(400).json({ error: "Invalid document data" });
    }
  });

  app.delete("/api/documents/:id", async (req, res) => {
    try {
      const success = await storage.deleteDocument(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Document not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete document" });
    }
  });

  app.post("/api/export", async (req, res) => {
    try {
      const validatedData = exportRequestSchema.parse(req.body);
      const document = await storage.getDocument(validatedData.documentId);

      if (!document) {
        return res.status(404).json({ error: "Document not found" });
      }

      const template = validatedData.customTemplate;

      if (validatedData.format === "pdf") {
        const pdfBuffer = await generatePDF(
          document.content,
          document.title,
          template || { id: validatedData.templateId }
        );
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader(
          "Content-Disposition",
          `attachment; filename="${document.title}.pdf"`
        );
        res.send(Buffer.from(pdfBuffer));
      } else if (validatedData.format === "docx") {
        const docxBuffer = await generateDOCX(
          document.content,
          document.title,
          template || { id: validatedData.templateId }
        );
        res.setHeader(
          "Content-Type",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        );
        res.setHeader(
          "Content-Disposition",
          `attachment; filename="${document.title}.docx"`
        );
        res.send(Buffer.from(docxBuffer));
      } else {
        res.status(400).json({ error: "Invalid export format" });
      }
    } catch (error) {
      console.error("Export error:", error);
      res.status(500).json({ error: "Failed to export document" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
