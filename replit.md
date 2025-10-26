# MarkWrite - Modern Markdown Editor

## Overview

MarkWrite is a modern, full-featured markdown editor with live preview and professional document export capabilities. Built with React, TypeScript, and Express, it provides a beautiful, distraction-free writing experience with powerful export features to PDF and DOCX formats.

## Key Features

- **Real-time Markdown Editing**: Split-screen editor with live preview
- **Rich Formatting Toolbar**: Quick access to all markdown formatting options
- **Document Management**: Create, edit, and manage multiple documents
- **Professional Export**: Export to PDF and DOCX with customizable style templates
- **Template Customization**: Adjust typography, spacing, and colors for exports
- **Auto-save**: Automatic document saving every second
- **Dark/Light Mode**: Full theme support with smooth transitions
- **Statistics**: Real-time word count, character count, and reading time
- **Responsive Design**: Works beautifully on desktop and mobile

## Tech Stack

### Frontend
- React with TypeScript
- Wouter for routing
- TanStack Query for data fetching
- Shadcn UI components
- Tailwind CSS for styling
- React Markdown for preview rendering
- Date-fns for date formatting

### Backend
- Express.js server
- In-memory storage (MemStorage)
- jsPDF for PDF generation
- docx library for DOCX export
- Zod for validation

## Project Structure

```
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── app-sidebar.tsx          # Document sidebar
│   │   │   ├── editor-toolbar.tsx       # Formatting toolbar
│   │   │   ├── markdown-editor.tsx      # Editor component
│   │   │   ├── markdown-preview.tsx     # Preview component
│   │   │   ├── export-dialog.tsx        # Export modal
│   │   │   ├── template-customizer.tsx  # Template customization
│   │   │   ├── status-bar.tsx           # Stats and save status
│   │   │   ├── theme-toggle.tsx         # Dark/light mode toggle
│   │   │   └── ui/                      # Shadcn components
│   │   ├── lib/
│   │   │   ├── export-templates.ts      # Default export templates
│   │   │   ├── theme-provider.tsx       # Theme context
│   │   │   └── queryClient.ts           # API client
│   │   ├── pages/
│   │   │   ├── editor.tsx               # Main editor page
│   │   │   └── not-found.tsx            # 404 page
│   │   └── App.tsx                      # App root
│   └── index.html
├── server/
│   ├── routes.ts                        # API endpoints
│   ├── storage.ts                       # Data persistence
│   └── index.ts                         # Server setup
└── shared/
    └── schema.ts                        # Shared types and schemas

```

## Export Templates

The application includes 4 pre-designed export templates:

1. **Modern**: Clean, contemporary design with Inter font
2. **Classic**: Traditional serif typography with elegant spacing
3. **Minimal**: Compact layout with maximum content density
4. **Professional**: Corporate-ready design with balanced typography

Each template can be fully customized with:
- Font family selection
- Font size and line height
- Heading scale
- Page margins
- Text, heading, and background colors

## API Endpoints

### Documents
- `GET /api/documents` - Get all documents
- `GET /api/documents/:id` - Get a specific document
- `POST /api/documents` - Create a new document
- `PUT /api/documents/:id` - Update a document
- `DELETE /api/documents/:id` - Delete a document

### Export
- `POST /api/export` - Export document to PDF or DOCX

## Data Model

### Document
```typescript
{
  id: string;
  title: string;
  content: string;
  updatedAt: Date;
}
```

### ExportTemplate
```typescript
{
  id: string;
  name: string;
  description: string;
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  headingScale: number;
  margins: { top, right, bottom, left };
  colors: { text, heading, background };
}
```

## Recent Changes

- **2025-10-26**: Initial implementation with full MVP features
  - Complete document CRUD operations
  - Real-time markdown editing with live preview
  - Professional export system with PDF and DOCX support
  - 4 pre-designed export templates with full customization
  - Auto-save functionality
  - Dark/light theme support
  - Document statistics and status tracking

## User Preferences

- Clean, modern UI following design guidelines
- Distraction-free writing experience
- Professional export capabilities for documents
- Smooth, responsive interactions throughout the app
