# Function Table - Quick Reference

## Installation (Copy & Paste)

```bash
# 1. Install dependencies
npm install react react-dom next @radix-ui/react-checkbox @radix-ui/react-dropdown-menu lucide-react lightgallery

# 2. Add shadcn/ui components
npx shadcn-ui@latest add table
npx shadcn-ui@latest add button
npx shadcn-ui@latest add checkbox
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add input

# 3. Copy files
mkdir -p src/components/function-table
cp FunctionTable.tsx src/components/function-table/index.tsx
cp types.ts src/types/function-table.ts
```

## Basic Usage

```typescript
import FunctionTable from '@/components/function-table';

export default function Page() {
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

  return <FunctionTable data={data} />;
}
```

## With Callbacks

```typescript
<FunctionTable
  data={data}
  onEdit={(rowId, field, value) => {
    console.log(`Updated ${field}:`, value);
  }}
  onImageClick={(rowId) => console.log('View images')}
  onInfoClick={(rowId) => console.log('Show info')}
  onDraggableClick={(rowId) => console.log('Drag row')}
  onPowerToggle={(rowId, isActive) => {
    console.log(`Row ${isActive ? 'activated' : 'deactivated'}`);
  }}
/>
```

## Data Interface

```typescript
interface FunctionTableData {
  id: string;                    // Required: unique ID
  route: string;                 // Route name
  no: number;                    // Sequence number
  code: string;                  // Route code
  name: string;                  // Location name
  delivery: string;              // Delivery window
  kilometer: number;             // Distance
  langtitude: number;            // Latitude
  longtitude: number;            // Longitude
  images?: string[];             // Image URLs
  info?: string;                 // Additional info
  isActive?: boolean;            // Active status
}
```

## Features Quick Guide

| Feature | Action | Code |
|---------|--------|------|
| **Edit Cell** | Click cell | Enter new value + Enter |
| **Sort** | Click header | Asc → Desc → None |
| **Hide Column** | Settings button | Select "Columns" |
| **View Images** | Image button | Auto-opens gallery |
| **Show Info** | Info button | `onInfoClick` callback |
| **Drag Row** | Drag button | `onDraggableClick` callback |
| **Toggle Power** | Power button | `onPowerToggle` callback |
| **Select Rows** | Checkbox | Multi-select enabled |

## Common Patterns

### Update State After Edit
```typescript
const [data, setData] = useState<FunctionTableData[]>([...]);

const handleEdit = (rowId: string, field: string, value: any) => {
  setData(prev => prev.map(row =>
    row.id === rowId ? { ...row, [field]: value } : row
  ));
};

<FunctionTable data={data} onEdit={handleEdit} />
```

### Save to API
```typescript
const handleEdit = async (rowId: string, field: string, value: any) => {
  await fetch(`/api/routes/${rowId}`, {
    method: 'PATCH',
    body: JSON.stringify({ [field]: value }),
  });
};
```

### Display Info Modal
```typescript
const [selectedRow, setSelectedRow] = useState<FunctionTableData | null>(null);

const handleInfoClick = (rowId: string) => {
  const row = data.find(r => r.id === rowId);
  setSelectedRow(row || null);
};

// Show modal with selectedRow?.info
```

### Handle Power Toggle
```typescript
const handlePowerToggle = (rowId: string, isActive: boolean) => {
  setData(prev => prev.map(row =>
    row.id === rowId ? { ...row, isActive } : row
  ));
};
```

## Styling Customization

### Change Button Colors
```css
/* function-table.css */
.action-button-image:hover {
  @apply text-blue-600;
}

.action-button-power.active {
  @apply text-green-600;
}
```

### Custom Table Height
```typescript
<div className="h-96 overflow-y-auto">
  <FunctionTable data={data} />
</div>
```

### Responsive Hiding
```typescript
<div className="hidden md:block">
  <FunctionTable data={data} />
</div>
```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Enter` | Save edit / Confirm action |
| `Escape` | Cancel edit |
| `Tab` | Navigate between cells |
| `Space` | Toggle checkbox / Select row |
| `↑ ↓` | Navigate rows (with focus) |

## Troubleshooting

### Table not showing
```typescript
// ✅ Make sure component is imported
import FunctionTable from '@/components/function-table';

// ✅ Make sure data is not empty
const data = [{id: '1', ...}];

// ✅ Make sure tailwind CSS is imported
import 'tailwindcss/tailwind.css';
```

### Styles not applying
```typescript
// ✅ Check tailwind config includes component paths
content: ['./src/**/*.{js,ts,jsx,tsx}']

// ✅ Import CSS file
import '@/styles/function-table.css';

// ✅ Make sure dark mode is configured
darkMode: ['class']
```

### Images not showing in gallery
```typescript
// ✅ Check image URLs are valid
images: ['https://example.com/image.jpg']

// ✅ Check CORS is enabled
// ✅ Use image proxy if needed
images: ['/api/proxy?url=' + encodeURIComponent(url)]
```

### Callbacks not firing
```typescript
// ✅ Make sure callback is defined
const handleEdit = (rowId, field, value) => {
  console.log('Callback fired!');
};

// ✅ Pass callback to component
<FunctionTable data={data} onEdit={handleEdit} />
```

## Performance Optimization

### For Large Datasets (1000+ rows)
```typescript
// Use pagination
const itemsPerPage = 20;
const page = 0;
const paginatedData = data.slice(
  page * itemsPerPage,
  (page + 1) * itemsPerPage
);

<FunctionTable data={paginatedData} />
```

### Memoize Callbacks
```typescript
import { useCallback } from 'react';

const handleEdit = useCallback(
  (rowId: string, field: string, value: any) => {
    setData(prev => prev.map(row =>
      row.id === rowId ? { ...row, [field]: value } : row
    ));
  },
  []
);
```

### Lazy Load Images
```typescript
const data = [
  {
    ...row,
    images: row.imageIds?.map(id => 
      `/api/images/${id}?lazy=true`
    ),
  },
];
```

## File Locations

```
your-project/
├── src/
│   ├── components/
│   │   ├── ui/                 (shadcn/ui components)
│   │   └── function-table/
│   │       └── index.tsx       (FunctionTable.tsx)
│   ├── types/
│   │   └── function-table.ts   (types.ts)
│   └── styles/
│       └── function-table.css  (function-table.css)
├── package.json
└── tailwind.config.js
```

## API Reference (Compact)

```typescript
// Props
onEdit?(rowId, field, value): void
onImageClick?(rowId): void
onInfoClick?(rowId): void
onDraggableClick?(rowId): void
onPowerToggle?(rowId, isActive): void

// Data
FunctionTableData {
  id: string
  route: string
  no: number
  code: string
  name: string
  delivery: string
  kilometer: number
  langtitude: number
  longtitude: number
  images?: string[]
  info?: string
  isActive?: boolean
}
```

## Documentation Files

- `README.md` - Overview & features
- `SETUP.md` - Installation guide
- `DOCUMENTATION.md` - Complete API
- `EXAMPLES.md` - Advanced patterns
- `INDEX.md` - Full guide
- `QUICK-REFERENCE.md` - This file

## Support Resources

1. **Installation Issues** → See SETUP.md
2. **API Questions** → See DOCUMENTATION.md
3. **Advanced Usage** → See EXAMPLES.md
4. **Component Issues** → Check browser console
5. **Performance** → See DOCUMENTATION.md performance tips

---

**Quick Links:**
- [Full Documentation](DOCUMENTATION.md)
- [Setup Guide](SETUP.md)
- [Examples](EXAMPLES.md)
- [Main README](README.md)

**Ready to use? Start with [SETUP.md](SETUP.md)!**
