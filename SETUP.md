# Setup Guide - Function Table Component

## Quick Start (5 minutes)

### Step 1: Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Step 2: Create shadcn/ui Components

If you don't have a Next.js project with shadcn/ui configured, run:

```bash
# Initialize shadcn/ui (if not already done)
npx shadcn-ui@latest init

# Add required components
npx shadcn-ui@latest add table
npx shadcn-ui@latest add button
npx shadcn-ui@latest add checkbox
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add input
```

### Step 3: Copy Component Files

```bash
# Create components directory if it doesn't exist
mkdir -p src/components/function-table

# Copy FunctionTable.tsx to components
cp FunctionTable.tsx src/components/function-table/index.tsx
```

### Step 4: Use the Component

```typescript
import FunctionTable from '@/components/function-table';

const data = [
  {
    id: '1',
    route: 'Route A',
    no: 1,
    code: 'RT001',
    name: 'Jakarta Center',
    delivery: 'Morning',
    kilometer: 25.5,
    langtitude: -6.2088,
    longtitude: 106.8456,
  },
];

export default function Page() {
  return <FunctionTable data={data} />;
}
```

## Project Structure

```
src/
├── components/
│   ├── ui/                          # shadcn/ui components
│   │   ├── table.tsx
│   │   ├── button.tsx
│   │   ├── checkbox.tsx
│   │   ├── dropdown-menu.tsx
│   │   └── input.tsx
│   └── function-table/
│       └── index.tsx                # FunctionTable component
├── pages/
│   └── function-table-demo.tsx      # Demo page
└── app/
    └── layout.tsx                   # Root layout
```

## Configuration Files Required

### `tailwind.config.ts`

```typescript
import type { Config } from 'tailwindcss'

const config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config

export default config
```

### `globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 0 0% 3.6%;
    --card: 0 0% 100%;
    --card-foreground: 0 0% 3.6%;
    --popover: 0 0% 100%;
    --popover-foreground: 0 0% 3.6%;
    --muted: 0 0% 96.1%;
    --muted-foreground: 0 0% 45.1%;
    --accent: 0 84.2% 60.2%;
    --accent-foreground: 0 0% 100%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 100%;
    --border: 0 0% 89.8%;
    --input: 0 0% 89.8%;
    --primary: 0 0% 9%;
    --primary-foreground: 0 0% 100%;
    --secondary: 0 0% 96.1%;
    --secondary-foreground: 0 0% 9%;
    --ring: 0 0% 3.6%;
  }

  .dark {
    --background: 0 0% 3.6%;
    --foreground: 0 0% 98.2%;
    --card: 0 0% 3.6%;
    --card-foreground: 0 0% 98.2%;
    --popover: 0 0% 3.6%;
    --popover-foreground: 0 0% 98.2%;
    --muted: 0 0% 14.9%;
    --muted-foreground: 0 0% 63.9%;
    --accent: 0 84.2% 60.2%;
    --accent-foreground: 0 0% 9%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 9%;
    --border: 0 0% 14.9%;
    --input: 0 0% 14.9%;
    --primary: 0 0% 98.2%;
    --primary-foreground: 0 0% 9%;
    --secondary: 0 0% 14.9%;
    --secondary-foreground: 0 0% 98.2%;
    --ring: 0 0% 83.1%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}

/* LightGallery Styles */
@import 'lightgallery/css/lightgallery.css';
@import 'lightgallery/css/lg-thumbnail.css';
@import 'lightgallery/css/lg-autoplay.css';
```

### `lib/utils.ts`

```typescript
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

## Component Installation Details

### Table Component
```bash
npx shadcn-ui@latest add table
```

The table component provides semantic HTML table structure with Tailwind styling.

### Button Component
```bash
npx shadcn-ui@latest add button
```

Used for all action buttons (Image, Info, Draggable, Power).

### Checkbox Component
```bash
npx shadcn-ui@latest add checkbox
```

Used for row selection and column visibility toggles.

### Dropdown Menu Component
```bash
npx shadcn-ui@latest add dropdown-menu
```

Used for the column visibility dropdown.

### Input Component
```bash
npx shadcn-ui@latest add input
```

Used for inline cell editing.

## Dependencies Breakdown

| Package | Purpose | Version |
|---------|---------|---------|
| react | UI library | ^18.3.0 |
| react-dom | DOM rendering | ^18.3.0 |
| next | Framework | ^14.0.0 |
| @radix-ui/* | Headless UI | Latest |
| tailwindcss | Styling | ^3.4.0 |
| lucide-react | Icons | ^0.294.0 |
| lightgallery | Image gallery | ^2.7.0 |

## Verifying Installation

### 1. Check Dependencies
```bash
npm list react @radix-ui/react-checkbox lucide-react lightgallery
```

### 2. Check Components
```bash
ls src/components/ui/
# Should show: table.tsx, button.tsx, checkbox.tsx, dropdown-menu.tsx, input.tsx
```

### 3. Run Dev Server
```bash
npm run dev
# Visit http://localhost:3000
```

## Troubleshooting Installation

### Issue: "Module not found" errors

**Solution**: Ensure all dependencies are installed
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Tailwind styles not applying

**Solution**: Check tailwind.config.ts includes correct paths
```typescript
content: [
  './src/**/*.{js,ts,jsx,tsx}',
  './pages/**/*.{js,ts,jsx,tsx}',
]
```

### Issue: shadcn/ui components missing

**Solution**: Re-run shadcn/ui setup
```bash
npx shadcn-ui@latest init
npx shadcn-ui@latest add table button checkbox dropdown-menu input
```

### Issue: LightGallery not loading

**Solution**: Import CSS files properly
```typescript
import 'lightgallery/css/lightgallery.css';
import 'lightgallery/css/lg-thumbnail.css';
```

## Next Steps

1. **View Demo**: Check `FunctionTableDemo.tsx` for usage examples
2. **Read Documentation**: See `DOCUMENTATION.md` for detailed API
3. **Customize**: Modify colors, icons, and behavior to match your design
4. **Deploy**: Push to production following your deployment process

## Support

For issues:
1. Check DOCUMENTATION.md troubleshooting section
2. Verify all dependencies are correctly installed
3. Check browser console for error messages
4. Review component imports and file paths

Happy coding! 🚀
