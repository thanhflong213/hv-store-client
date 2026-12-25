# Multi-Website Template Builder System

A comprehensive guide for building a template selection and customization system that allows users to:

- Choose from different website types
- Select templates
- Customize UI components
- Preview changes in real-time

---

## Architecture Overview

### System Levels

```
┌─────────────────────────────────────────┐
│      USER INTERFACE (Template Selector)  │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│    TEMPLATE LAYER (Pre-built layouts)   │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  COMPONENT LAYER (Customizable parts)   │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│    STYLE LAYER (Tailwind + Themes)      │
└─────────────────────────────────────────┘
```

---

## Data Structure for Templates

### 1. **Website Type Definition**

```typescript
interface WebsiteType {
  id: string;
  name: string;
  category:
    | "ecommerce"
    | "saas"
    | "blog"
    | "corporate"
    | "portfolio"
    | "news"
    | "social"
    | "educational"
    | "health"
    | "realestate"
    | "restaurant"
    | "app";
  description: string;
  icon: React.ReactNode;
  color: string;
  templates: Template[];
  features: string[];
  bestFor: string[];
  industry: string;
  commonPages: PageType[];
}
```

### 2. **Template Definition**

```typescript
interface Template {
  id: string;
  name: string;
  description: string;
  websiteTypeId: string;
  thumbnail: string;
  preview: string;
  sections: Section[];
  colors: ThemeConfig;
  components: ComponentConfig[];
  metadata: {
    pages: string[];
    buildTime: number;
    difficulty: "easy" | "medium" | "hard";
    popularity: number;
  };
}
```

### 3. **Section Definition**

```typescript
interface Section {
  id: string;
  name: string;
  componentType:
    | "hero"
    | "carousel"
    | "grid"
    | "timeline"
    | "testimonial"
    | "pricing"
    | "faq"
    | "newsletter"
    | "cta"
    | "stats";
  content: unknown;
  styling: {
    backgroundColor: string;
    padding: string;
    alignment: string;
    width: "full" | "container" | "lg" | "md";
  };
  order: number;
  editable: boolean;
}
```

### 4. **Component Configuration**

```typescript
interface ComponentConfig {
  id: string;
  type: string;
  props: Record<string, unknown>;
  variants: {
    size: "sm" | "md" | "lg";
    color: string;
    style: "solid" | "outline" | "ghost";
  };
  customizable: boolean;
}
```

### 5. **Theme Configuration**

```typescript
interface ThemeConfig {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  mutedForeground: string;
  border: string;
  destructive: string;
  darkMode: boolean;
  font: {
    sans: string;
    serif: string;
    mono: string;
  };
}
```

---

## Project Structure for Template System

```
src/
├── templates/                          # All template definitions
│   ├── types.ts                       # Template types
│   ├── registry.ts                    # All templates registry
│   │
│   ├── ecommerce/
│   │   ├── home-minimal.ts
│   │   ├── home-luxury.ts
│   │   ├── home-modern.ts
│   │   └── ...
│   │
│   ├── saas/
│   │   ├── home-startup.ts
│   │   ├── home-enterprise.ts
│   │   └── ...
│   │
│   ├── blog/
│   │   ├── home-minimal.ts
│   │   ├── home-magazine.ts
│   │   └── ...
│   │
│   └── ... (other types)
│
├── components/
│   ├── template-sections/             # Page sections
│   │   ├── hero-section.tsx
│   │   ├── features-section.tsx
│   │   ├── testimonials-section.tsx
│   │   ├── pricing-section.tsx
│   │   ├── newsletter-section.tsx
│   │   ├── faq-section.tsx
│   │   ├── cta-section.tsx
│   │   ├── stats-section.tsx
│   │   └── ...
│   │
│   ├── template-builder/              # Builder UI
│   │   ├── template-selector.tsx
│   │   ├── preview-panel.tsx
│   │   ├── customization-panel.tsx
│   │   ├── color-picker.tsx
│   │   ├── section-editor.tsx
│   │   └── component-library.tsx
│   │
│   ├── ui/                            # Base components (already have)
│   └── shared/                        # Shared components
│
├── hooks/
│   ├── use-template.ts               # Template context
│   ├── use-customization.ts          # Customization state
│   ├── use-preview.ts                # Preview management
│   └── use-theme.ts                  # Theme management
│
├── lib/
│   ├── template-utils.ts             # Template utilities
│   ├── theme-utils.ts                # Theme utilities
│   ├── export.ts                     # Export functionality
│   └── validation.ts                 # Validation
│
├── pages/
│   ├── builder/
│   │   ├── index.tsx                 # Template selector
│   │   └── [id]/                     # Template editor
│   │       └── page.tsx
│   │
│   └── templates/
│       ├── showcase.tsx              # All templates preview
│       └── types.tsx                 # Website types info
│
└── styles/
    ├── templates.css                 # Template specific styles
    └── builder.css                   # Builder styles
```

---

## Key Features to Implement

### 1. **Template Selector**

```tsx
// Shows all website types and templates
// User can:
- Filter by industry/type
- See live preview
- View demo site
- View template details
- Select and customize
```

### 2. **Template Customizer**

```tsx
// Allow users to:
- Change colors/theme
- Edit text content
- Reorder sections
- Add/remove sections
- Upload images
- Change layouts
- Preview changes in real-time
```

### 3. **Component Editor**

```tsx
// For each component:
- Edit text
- Change styling
- Replace images
- Adjust spacing
- Preview variations
- Copy/duplicate
```

### 4. **Color/Theme Editor**

```tsx
- Color wheel picker
- Preset color schemes
- Dark/Light mode toggle
- Font selection
- Live preview
```

### 5. **Export/Deployment**

```tsx
- Export as HTML/CSS
- Export as Next.js project
- Generate code snippets
- Download files
- Deploy to hosting
```

---

## Implementation Steps

### Step 1: Create Template Data Structure

```typescript
// templates/registry.ts
export const TEMPLATES: WebsiteType[] = [
  {
    id: "ecommerce",
    name: "E-Commerce",
    templates: [
      {
        id: "ecom-minimal",
        name: "Minimal Store",
        // ... config
      },
      // more templates
    ],
  },
  // more types
];
```

### Step 2: Create Section Components

```typescript
// components/template-sections/hero-section.tsx
export function HeroSection({ data, editable, onEdit }) {
  return (
    <section>
      {/* Render hero with data */}
      {editable && <EditButton onClick={onEdit} />}
    </section>
  );
}
```

### Step 3: Create Context for State Management

```typescript
// hooks/use-template.ts
const TemplateContext = createContext();

export function TemplateProvider({ children }) {
  const [template, setTemplate] = useState();
  const [customizations, setCustomizations] = useState({});
  // ...
}
```

### Step 4: Build Template Selector Page

```typescript
// pages/builder/index.tsx
// Show all website types
// Allow filtering, searching, previewing
// Navigate to customizer on select
```

### Step 5: Build Customizer Page

```typescript
// pages/builder/[id]/page.tsx
// Split view: Preview + Editor
// Customize colors, content, sections
// Export options
```

### Step 6: Add Preview/Export Features

```typescript
// Export to:
- React components
- HTML files
- Tailwind CSS
- Next.js project
```

---

## User Journey

```
1. LANDING
   ↓
2. BROWSE WEBSITE TYPES (Filter, Search, Preview)
   ↓
3. SELECT TEMPLATE (View Demo, Details, Features)
   ↓
4. CUSTOMIZE
   ├─ Edit Colors
   ├─ Edit Content
   ├─ Reorder Sections
   ├─ Add/Remove Sections
   └─ Preview Live
   ↓
5. EXPORT/DEPLOY
   ├─ Download Code
   ├─ Deploy to Hosting
   └─ Share Preview Link
```

---

## Database Schema (if needed)

### Collections

```sql
-- Website Types
CREATE TABLE website_types (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255),
  category VARCHAR(50),
  description TEXT,
  icon_url VARCHAR(500),
  industry VARCHAR(100)
);

-- Templates
CREATE TABLE templates (
  id VARCHAR(50) PRIMARY KEY,
  website_type_id VARCHAR(50),
  name VARCHAR(255),
  description TEXT,
  thumbnail_url VARCHAR(500),
  preview_url VARCHAR(500),
  config JSON,
  created_at TIMESTAMP,
  FOREIGN KEY (website_type_id) REFERENCES website_types(id)
);

-- User Projects
CREATE TABLE user_projects (
  id VARCHAR(50) PRIMARY KEY,
  user_id VARCHAR(50),
  template_id VARCHAR(50),
  name VARCHAR(255),
  customizations JSON,
  created_at TIMESTAMP,
  updated_at TIMESTAMP,
  FOREIGN KEY (template_id) REFERENCES templates(id)
);

-- Template Sections
CREATE TABLE template_sections (
  id VARCHAR(50) PRIMARY KEY,
  template_id VARCHAR(50),
  type VARCHAR(50),
  content JSON,
  styling JSON,
  position INT,
  FOREIGN KEY (template_id) REFERENCES templates(id)
);
```

---

## Features by Complexity Level

### **MVP (Minimum Viable Product)**

```
✓ Show 3-4 website types
✓ 2 templates per type
✓ Basic color customization
✓ Content editing
✓ Live preview
✓ Export as HTML
```

### **Level 2**

```
+ 10+ website types
+ 5+ templates per type
+ Advanced customization
+ Component library editor
+ Section reordering
+ Dark mode support
+ Export as Next.js
```

### **Level 3 (Full Featured)**

```
+ 12+ website types
+ 10+ templates per type
+ Drag-and-drop builder
+ Component creation
+ Advanced theming
+ Template sharing
+ Analytics
+ Deployment integration
+ API for programmatic access
```

---

## Technology Recommendations

### Frontend

```
✓ Next.js 14+
✓ React 19+
✓ TypeScript
✓ Tailwind CSS
✓ ShadcN/ui
✓ Framer Motion (animations)
✓ react-dnd (drag-drop builder)
✓ zustand or jotai (state)
```

### Backend (if needed)

```
✓ Next.js API Routes
✓ Prisma (ORM)
✓ PostgreSQL/MongoDB
✓ NextAuth (authentication)
✓ Vercel (deployment)
```

### Additional Tools

```
✓ Storybook (component docs)
✓ ESLint + Prettier (code quality)
✓ Jest (testing)
✓ GitHub Actions (CI/CD)
```

---

## Monetization Ideas

```
1. Free Tier
   - Access to 5 website types
   - 2 templates per type
   - Basic customization
   - Limited exports

2. Pro Tier ($9-19/month)
   - All website types
   - All templates
   - Advanced customization
   - Code export
   - Hosting integration

3. Enterprise Tier
   - Custom templates
   - Priority support
   - API access
   - White-label options
   - Team collaboration
```

---

## Success Metrics

Track:

```
- Templates created/used
- Customization depth
- Export frequency
- User retention
- Feature adoption
- Performance metrics
```

---

## Next Steps

1. **Create template data structure** (1-2 days)
2. **Build 2-3 templates** as examples (3-5 days)
3. **Create section components** (3-5 days)
4. **Build template selector UI** (2-3 days)
5. **Build customizer interface** (3-5 days)
6. **Implement export features** (2-3 days)
7. **Add more templates** (ongoing)
8. **Gather user feedback** (ongoing)

---

## Example: Building an E-Commerce Template

### Step 1: Define Template

```typescript
export const ecomMinimalTemplate: Template = {
  id: 'ecom-minimal',
  name: 'Minimal Store',
  sections: [
    { id: 'hero', name: 'Hero Banner', type: 'hero', ... },
    { id: 'categories', name: 'Categories', type: 'grid', ... },
    { id: 'featured', name: 'Featured Products', type: 'carousel', ... },
    { id: 'newsletter', name: 'Newsletter', type: 'newsletter', ... },
  ],
  colors: { /* default colors */ }
};
```

### Step 2: Create Page

```typescript
export default function EcomMinimalPage() {
  const { template, customizations } = useTemplate('ecom-minimal');

  return (
    <div>
      <HeroSection data={template.sections[0]} />
      <CategoriesSection data={template.sections[1]} />
      <ProductCarousel data={template.sections[2]} />
      <NewsletterSection data={template.sections[3]} />
    </div>
  );
}
```

### Step 3: Add Customizer

```typescript
<TemplateCustomizer
  template={template}
  onColorChange={handleColorChange}
  onContentChange={handleContentChange}
  onSectionReorder={handleReorder}
/>
```

---

This system gives you a scalable, user-friendly way to showcase and sell templates!
