import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const documents = pgTable("documents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  content: text("content").notNull().default(""),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertDocumentSchema = createInsertSchema(documents).omit({
  id: true,
  updatedAt: true,
});

export type InsertDocument = z.infer<typeof insertDocumentSchema>;
export type Document = typeof documents.$inferSelect;

export const exportTemplateSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  fontFamily: z.string(),
  fontSize: z.number(),
  lineHeight: z.number(),
  headingScale: z.number(),
  margins: z.object({
    top: z.number(),
    right: z.number(),
    bottom: z.number(),
    left: z.number(),
  }),
  colors: z.object({
    text: z.string(),
    heading: z.string(),
    background: z.string(),
  }),
});

export type ExportTemplate = z.infer<typeof exportTemplateSchema>;

export const exportRequestSchema = z.object({
  documentId: z.string(),
  format: z.enum(["pdf", "docx"]),
  templateId: z.string(),
  customTemplate: exportTemplateSchema.optional(),
});

export type ExportRequest = z.infer<typeof exportRequestSchema>;
