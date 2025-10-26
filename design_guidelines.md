# Design Guidelines: Modern Markdown Editor Web Application

## Design Approach

**Selected Approach**: Design System-inspired (Notion + VS Code + Linear fusion)

This markdown editor prioritizes **productivity and clarity** over decorative elements. The design draws from industry-leading editors: Notion's clean interface, VS Code's efficient layout patterns, and Linear's modern typography. The focus is on distraction-free writing with powerful export capabilities.

## Core Design Elements

### A. Typography System

**Primary Font Family**: Inter (Google Fonts)
- Interface elements: 400, 500, 600 weights
- Editor content: system-ui for optimal readability

**Type Scale**:
- Page titles: text-2xl (24px), font-semibold
- Section headers: text-lg (18px), font-medium
- Body/interface: text-base (16px), font-normal
- Toolbar labels: text-sm (14px), font-medium
- Helper text: text-xs (12px), font-normal
- Editor content: text-base with line-height-7 (1.75rem) for comfortable reading

### B. Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, and 8
- Component padding: p-4 or p-6
- Section gaps: gap-6 or gap-8
- Icon-text spacing: gap-2
- Button padding: px-4 py-2

**Grid Structure**: 
- Main application uses full-viewport height layout
- Split-screen editor: 50/50 default split with resizable divider
- Toolbar: Fixed height header (h-14)
- Status bar: Fixed bottom bar (h-8)

### C. Application Layout Structure

**Main Editor Interface**:
- Top toolbar (h-14): Format controls, export button, settings
- Split workspace area: Editor pane (left) | Preview pane (right)
- Resizable divider between panes (w-1 with drag handle)
- Bottom status bar: Word count, character count, reading time

**Sidebar (File Management)**:
- Collapsible left sidebar (w-64 when open)
- Document list with search/filter
- New document button (prominent)
- Recent documents section

**Export Dialog (Modal)**:
- Centered modal (max-w-4xl)
- Two-column layout: Format selection (left) | Template preview (right)
- Template cards in grid (grid-cols-2 gap-4)
- Action buttons: sticky footer with Cancel/Export

**Template Customization Panel**:
- Side panel overlay (w-96)
- Accordion sections for: Typography, Spacing, Headers/Footers
- Live preview updates
- Reset to defaults button

## D. Component Library

### Navigation & Controls

**Toolbar Structure**:
- Grouped button sets separated by dividers (border-r with mx-2)
- Button groups: Text formatting | Lists | Insert elements | View options
- Right-aligned: Export, Settings, Theme toggle, User menu

**Toolbar Buttons**:
- Icon-only buttons: w-8 h-8, rounded-md
- Icon + label buttons: px-3 h-8, gap-2
- Hover states with subtle elevation
- Active state for toggle buttons (formatting applied)

**Format Control Groups**:
1. Text: Bold, Italic, Strikethrough, Code
2. Headings: H1, H2, H3 dropdown
3. Lists: Bullet, Numbered, Checklist
4. Insert: Link, Image, Table, Code Block
5. View: Split view toggle, Preview only, Editor only

### Editor Components

**Markdown Editor Pane**:
- Full-height container with overflow-y-auto
- Padding: p-8 for comfortable margins
- Syntax highlighting for markdown elements
- Line numbers (optional toggle): w-12 area on left
- Monospace font: JetBrains Mono or Fira Code

**Preview Pane**:
- Styled markdown output matching selected export template
- Padding: p-12 for document appearance
- Max-width: max-w-4xl mx-auto (readable line length)
- Responsive typography scaling

**Resizable Divider**:
- Vertical bar: w-1
- Hover area: w-4 (invisible expansion for easier grabbing)
- Cursor: cursor-col-resize
- Visual indicator on hover

### File Management

**Sidebar Document List**:
- Each item: p-3, rounded-lg
- Item structure: Document title (truncate) + Modified date (text-xs)
- Active document: distinct treatment
- Hover states for all items
- Context menu trigger (right-click or three-dot menu)

**Search/Filter Bar**:
- Input field: h-9, px-3, rounded-md
- Search icon prefix
- Clear button suffix (when text present)
- Margin: m-4

### Modals & Overlays

**Export Dialog Structure**:
- Header: Export Document (text-xl, font-semibold)
- Format selector: Horizontal tab-like buttons (PDF | DOCX)
- Template grid: 2 columns on desktop, 1 on mobile
- Preview area: aspect-[3/4] ratio showing template
- Footer actions: space-x-4, justify-end

**Template Cards**:
- Border container with rounded-lg
- Template preview thumbnail
- Template name (text-base, font-medium)
- Description (text-sm)
- Select button or radio selection

**Template Customization Panel**:
- Slide-in from right
- Section headers: text-sm, font-semibold, uppercase, tracking-wide
- Form inputs with labels above
- Font selector: Dropdown
- Size controls: Number input or slider
- Spacing: Preset options (Compact, Normal, Relaxed)

### Form Elements

**Standard Input Fields**:
- Height: h-10
- Padding: px-3
- Border radius: rounded-md
- Focus ring treatment

**Buttons - Primary**:
- Height: h-10
- Padding: px-6
- Rounded: rounded-lg
- Font: text-sm, font-medium

**Buttons - Secondary**:
- Same dimensions as primary
- Outlined style with border

**Dropdowns/Selects**:
- Height: h-10
- Chevron icon on right
- Options list: rounded-lg, shadow-lg

### Status & Feedback

**Status Bar Items**:
- Flex container with gap-6
- Each stat: Icon + Count/Label
- Font: text-xs
- Left-aligned: Word count, Character count, Reading time
- Right-aligned: Auto-save status, Sync indicator

**Toast Notifications**:
- Fixed positioning: top-4, right-4
- Max-width: max-w-sm
- Padding: p-4
- Icon + Message + Dismiss button
- Auto-dismiss after 5 seconds

## E. Interaction Patterns

**Split View Controls**:
- Toggle buttons to switch between: Editor + Preview | Editor Only | Preview Only
- Keyboard shortcuts displayed in tooltips
- Smooth transitions when switching views

**Auto-save Indicator**:
- Small text in status bar
- States: "All changes saved" | "Saving..." | "Failed to save"
- Icon changes based on state

**Export Flow**:
1. Click Export button → Modal opens
2. Select format (PDF/DOCX) → Templates filter
3. Choose template → Preview updates
4. Optional: Click Customize → Panel slides in
5. Confirm → Processing indicator → Download

**Template Preview**:
- Live updating preview as customization changes
- Scrollable preview area if content exceeds viewport

## F. Responsive Behavior

**Desktop (lg and above)**:
- Full split-screen layout
- Sidebar visible by default
- All toolbar buttons with labels

**Tablet (md)**:
- Sidebar collapses to icon-only or hidden
- Toolbar buttons may lose labels (icon-only)
- Split view maintained but narrower panes

**Mobile (base)**:
- Stack editor and preview vertically or tab-based view
- Toolbar becomes scrollable horizontal strip
- Sidebar becomes full-screen overlay when opened
- Export dialog becomes full-screen modal

## Images

This application does **not require a hero image** as it's a productivity tool, not a marketing site. However, include:

1. **Empty State Illustrations**: Simple, friendly SVG illustrations for:
   - New user (no documents): "Start writing" message with document icon
   - Empty search results: "No documents found" with search icon
   - Export templates: Small preview thumbnails showing document layout

2. **Template Preview Thumbnails**: Generate simple document mockups showing:
   - Page layout structure
   - Typography hierarchy
   - Margin/spacing treatment
   - Each template should be visually distinct

All illustrations should be minimalist line drawings, maintaining focus on the editor functionality rather than decorative elements.