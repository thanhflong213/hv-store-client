# Quick Package Setup Guide

Complete installation and configuration guide for all recommended packages.

---

## 🚀 Quick Start - Install Everything

```bash
# Core packages (essential)
npm install lucide-react framer-motion react-hook-form zod class-variance-authority clsx next-themes

# Optional but recommended
npm install @headlessui/react embla-carousel embla-carousel-react

# Development packages
npm install -D @tailwindcss/forms @tailwindcss/typography @tailwindcss/aspect-ratio

# If you want component documentation
npm install -D storybook @storybook/react
```

**Total time**: ~5-10 minutes depending on internet speed

---

## 📦 Package-by-Package Setup

### 1. **Lucide React** (Icons) ⭐ Essential

```bash
npm install lucide-react
```

**Configuration**: No setup needed

**Usage**:

```tsx
import { Heart, ShoppingCart, Menu } from "lucide-react";

export function MyComponent() {
  return (
    <button>
      <Heart size={24} className="text-red-500" />
    </button>
  );
}
```

**Why**: Beautiful, consistent icons. Better than creating your own SVGs.

---

### 2. **Framer Motion** (Animations) ⭐ Essential

```bash
npm install framer-motion
```

**Configuration**: No setup needed

**Basic Usage**:

```tsx
import { motion } from "framer-motion";

export function AnimatedCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-lg p-6"
    >
      Animated content
    </motion.div>
  );
}
```

**Common Animations**:

- Fade in/out
- Slide in/out
- Scale
- Rotate
- Stagger effects (for lists)
- Scroll animations

**Why**: Smooth, performant animations that enhance UX.

---

### 3. **React Hook Form** (Forms) ⭐ Essential

```bash
npm install react-hook-form zod
```

**Configuration**:

```tsx
// Create a schema validator
import { z } from "zod";

const formSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

type FormData = z.infer<typeof formSchema>;
```

**Usage**:

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("email")} />
      {errors.email && <span>{errors.email.message}</span>}

      <input type="password" {...register("password")} />
      {errors.password && <span>{errors.password.message}</span>}

      <button type="submit">Login</button>
    </form>
  );
}
```

**Why**: Lightweight form handling with validation, minimal re-renders.

---

### 4. **Headless UI** (Component Logic)

```bash
npm install @headlessui/react
```

**Configuration**: Works with Tailwind CSS

**Usage**:

```tsx
import { Dialog, Transition } from "@headlessui/react";
import { Fragment } from "react";

export function Modal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>

      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" onClose={() => setIsOpen(false)}>
          <Dialog.Overlay />
          <Dialog.Title>Modal Title</Dialog.Title>
          <Dialog.Description>Modal description</Dialog.Description>
        </Dialog>
      </Transition>
    </>
  );
}
```

**Components**: Dialog, Menu, Listbox, Popover, Switch, Tab, Disclosure

**Why**: Unstyled, accessible component logic you can style with Tailwind.

---

### 5. **Class Variance Authority** (Component Variants)

```bash
npm install class-variance-authority clsx
```

**Configuration**: No setup needed

**Usage**:

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import clsx from "clsx";

const buttonStyles = cva(
  "px-4 py-2 rounded-lg font-semibold transition-colors",
  {
    variants: {
      variant: {
        primary: "bg-blue-600 text-white hover:bg-blue-700",
        secondary: "bg-gray-200 text-black hover:bg-gray-300",
        outline: "border-2 border-blue-600 text-blue-600 hover:bg-blue-50",
      },
      size: {
        sm: "text-sm px-3 py-1",
        md: "text-base px-4 py-2",
        lg: "text-lg px-6 py-3",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonStyles>;

export function Button({ variant, size, className, ...props }: ButtonProps) {
  return (
    <button className={buttonStyles({ variant, size, className })} {...props} />
  );
}

// Usage
<Button variant="outline" size="lg">
  Click me
</Button>;
```

**Why**: Type-safe component variants without complex conditional logic.

---

### 6. **Next Themes** (Dark Mode)

```bash
npm install next-themes
```

**Configuration**:

```tsx
// app/layout.tsx
import { ThemeProvider } from "next-themes";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

**Usage**:

```tsx
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
      Toggle Theme
    </button>
  );
}
```

**Tailwind Config** (already set in ShadcN):

```js
// tailwind.config.js
module.exports = {
  darkMode: "class",
  // ...
};
```

**Why**: Easy dark mode support for better UX and battery life on dark displays.

---

### 7. **Embla Carousel** (Advanced Carousels)

```bash
npm install embla-carousel embla-carousel-react
```

**Configuration**: No setup needed (ShadcN uses this)

**Usage**:

```tsx
import useEmblaCarousel from "embla-carousel-react";

export function Carousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  return (
    <div ref={emblaRef} className="overflow-hidden">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((item) => (
          <div key={item} className="flex-[0_0_100%] min-w-0">
            <img src={`/image-${item}.jpg`} />
          </div>
        ))}
      </div>
    </div>
  );
}
```

**Why**: Better performance than basic carousels, smooth animations, mobile-friendly.

---

### 8. **Tailwind Forms Plugin**

```bash
npm install -D @tailwindcss/forms
```

**Configuration**:

```js
// tailwind.config.js
module.exports = {
  plugins: [require("@tailwindcss/forms")],
};
```

**What it does**: Resets and enhances form element styling with Tailwind

**Without plugin**:

```css
/* Ugly default form styles */
input,
select,
textarea {
  border: 1px solid gray;
  /* browser defaults */
}
```

**With plugin**:

```css
/* Beautiful, consistent form styles */
input,
select,
textarea {
  border-color: var(--tw-border-opacity);
  /* tailwind-styled */
}
```

---

### 9. **Tailwind Typography Plugin**

```bash
npm install -D @tailwindcss/typography
```

**Configuration**:

```js
// tailwind.config.js
module.exports = {
  plugins: [require("@tailwindcss/typography")],
};
```

**Usage**:

```tsx
export function BlogPost() {
  return (
    <article className="prose prose-lg dark:prose-invert">
      <h1>Blog Title</h1>
      <p>Blog content here...</p>
      <ul>
        <li>Item 1</li>
        <li>Item 2</li>
      </ul>
    </article>
  );
}
```

**Why**: Makes blog posts and long-form content readable with proper typography.

---

### 10. **Storybook** (Component Documentation)

```bash
npm install -D storybook @storybook/react @storybook/addon-essentials
npx storybook init
```

**Configuration**: Automatically configured by `init`

**Usage** - Create `Button.stories.tsx`:

```tsx
import { Button } from "./button";
import type { Meta, StoryObj } from "@storybook/react";

const meta = {
  component: Button,
  tags: ["autodocs"],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: "primary",
    children: "Click me",
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
    children: "Click me",
  },
};

export const Large: Story = {
  args: {
    size: "lg",
    children: "Large Button",
  },
};
```

**Run**: `npm run storybook`

**Why**:

- Document components
- Test variations
- Visual regression testing
- Team collaboration

---

## ⚙️ Tailwind CSS Configuration

Update your `tailwind.config.js`:

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Add custom colors if needed
        primary: "#3B82F6",
        secondary: "#10B981",
      },
      spacing: {
        // Add custom spacing
        128: "32rem",
        144: "36rem",
      },
      animation: {
        // Add custom animations
        "scroll-x": "scroll-x 30s linear infinite",
      },
      keyframes: {
        "scroll-x": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")],
};
```

---

## 📝 Update your `package.json`

```json
{
  "name": "hv-store-client",
  "version": "1.0.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "storybook": "storybook dev -p 6006",
    "storybook:build": "storybook build"
  },
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "tailwindcss": "^3.4.0",
    "shadcn-ui": "latest",
    "lucide-react": "^0.263.0",
    "framer-motion": "^10.16.0",
    "react-hook-form": "^7.48.0",
    "zod": "^3.22.0",
    "@hookform/resolvers": "^3.3.0",
    "@headlessui/react": "^1.7.0",
    "embla-carousel": "^7.1.0",
    "embla-carousel-react": "^7.1.0",
    "clsx": "^2.0.0",
    "class-variance-authority": "^0.7.0",
    "next-themes": "^0.2.1"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "@types/react": "^18.0.0",
    "@types/node": "^20.0.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "@tailwindcss/forms": "^0.5.0",
    "@tailwindcss/typography": "^0.5.0",
    "storybook": "^7.4.0",
    "@storybook/react": "^7.4.0",
    "@storybook/addon-essentials": "^7.4.0"
  }
}
```

---

## 🎨 Create a Custom Hook for Common Patterns

```typescript
// hooks/use-form-state.ts
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

export function useFormState<T extends z.ZodType>(
  schema: T,
  onSubmit: (data: z.infer<T>) => Promise<void> | void,
) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<T>>({
    resolver: zodResolver(schema),
  });

  const handleSubmit = form.handleSubmit(async (data) => {
    setIsLoading(true);
    setError(null);
    try {
      await onSubmit(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  });

  return { form, handleSubmit, isLoading, error };
}
```

---

## ✅ Verification Checklist

After installation, verify everything works:

```bash
# 1. Check imports work
npm run build

# 2. Test dev server
npm run dev
# Visit http://localhost:3000

# 3. Test Storybook (if installed)
npm run storybook
# Visit http://localhost:6006

# 4. Check for errors
npm run lint
```

---

## 🚨 Common Issues & Fixes

### Issue: "Module not found: Can't resolve 'lucide-react'"

```bash
# Solution
npm install lucide-react
npm run dev  # restart dev server
```

### Issue: TypeScript errors with Zod

```bash
# Solution - install missing package
npm install @hookform/resolvers
```

### Issue: Tailwind styles not applying

```bash
# Solution 1: Check tailwind.config.js content paths
# Solution 2: Rebuild Tailwind cache
rm -rf .next node_modules/.cache
npm run build
```

### Issue: Storybook not working

```bash
# Solution
npx storybook init
npm run storybook
```

---

## 📚 Learning Resources

### Official Docs

- [Tailwind CSS](https://tailwindcss.com/docs)
- [ShadcN/ui](https://ui.shadcn.com)
- [Framer Motion](https://www.framer.com/motion/)
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev)

### YouTube Channels

- Vercel (Next.js)
- Web Dev Simplified (React)
- Traversy Media (Full Stack)

### Practice Projects

1. E-commerce site with cart
2. Blog with search
3. Dashboard with charts
4. Social media feed
5. Video streaming platform

---

## 🎯 Next Steps

1. **Install all packages** (5 min)
2. **Configure Tailwind** (5 min)
3. **Test with Storybook** (10 min)
4. **Create 3 example components** (30 min)
5. **Build first template** (1-2 hours)

---

You're all set! Ready to start building amazing templates? 🚀
