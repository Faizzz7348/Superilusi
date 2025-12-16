# Function Table Component

A modern, feature-rich table component built with React, TypeScript, and shadcn/ui design patterns. Perfect for displaying and managing function/delivery route data with advanced editing capabilities.

## Features

✨ **Core Features:**
- 📝 **Inline Editing**: Click any cell to edit data in place
- 🔄 **Sorting**: Click column headers to sort data (ascending/descending)
- 👁️ **Column Visibility Toggle**: Show/hide columns dynamically
- 🖼️ **Image Gallery**: View images with LightGallery integration
- ℹ️ **Info Button**: Display row information
- 🤝 **Draggable**: Drag handle for reordering
- ⚡ **Power Toggle**: Activate/deactivate rows
- ✅ **Row Selection**: Multi-select rows with checkboxes
- 🎨 **Dark Mode**: Full dark mode support

## Installation

### 1. Install Dependencies

```bash
npm install react react-dom next @radix-ui/react-checkbox @radix-ui/react-dropdown-menu lucide-react lightgallery
# or
yarn add react react-dom next @radix-ui/react-checkbox @radix-ui/react-dropdown-menu lucide-react lightgallery
```

### 2. Setup shadcn/ui Components

The component requires the following shadcn/ui components. Install them using:

```bash
npx shadcn-ui@latest add table
npx shadcn-ui@latest add button
npx shadcn-ui@latest add checkbox
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add input
```

### 3. Copy the Component

Place `FunctionTable.tsx` in your components directory:
```
src/components/function-table/
├── index.tsx (FunctionTable.tsx)
└── ...
```

## Usage

### Basic Example

```typescript
import FunctionTable, { FunctionTableData } from '@/components/function-table';

const tableData: FunctionTableData[] = [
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
    images: ['https://example.com/image1.jpg'],
    info: 'Distribution center info',
    isActive: true,
  },
  // ... more data
];

export default function TablePage() {
  const handleEdit = (rowId: string, field: string, value: any) => {
    console.log(`Updated ${field}:`, value);
    // Update your data source
  };

  const handlePowerToggle = (rowId: string, isActive: boolean) => {
    console.log(`Row ${rowId} is now ${isActive ? 'active' : 'inactive'}`);
  };

  return (
    <FunctionTable
      data={tableData}
      onEdit={handleEdit}
      onPowerToggle={handlePowerToggle}
    />
  );
}
```

## Data Structure

```typescript
interface FunctionTableData {
  id: string;
  route: string;
  no: number;
  code: string;
  name: string;
  delivery: string;
  kilometer: number;
  langtitude: number;
  longtitude: number;
  images?: string[];        // Array of image URLs for gallery
  info?: string;            // Additional information
  isActive?: boolean;       // Active/inactive status
}
```

## Props

```typescript
interface FunctionTableProps {
  data: FunctionTableData[];                              // Table data
  onEdit?: (rowId: string, field: string, value: any) => void;  // Edit callback
  onImageClick?: (rowId: string) => void;                // Image button click
  onInfoClick?: (rowId: string) => void;                 // Info button click
  onDraggableClick?: (rowId: string) => void;            // Draggable click
  onPowerToggle?: (rowId: string, isActive: boolean) => void;  // Power toggle
}
```

## Features Explained

### 📝 Inline Editing

Click on any cell to edit its value. Press Enter to save or Escape to cancel.

```typescript
const handleEdit = (rowId: string, field: string, value: any) => {
  setData(prev => prev.map(row => 
    row.id === rowId ? { ...row, [field]: value } : row
  ));
};
```

### 🔄 Sorting

Click on column headers to toggle between ascending, descending, and no sorting.

**Supported numeric sorting**: No, Kilometer, Langtitude, Longtitude
**String sorting**: All text fields (Route, Code, Name, Delivery)

### 👁️ Column Visibility

Click the "Columns" button to toggle column visibility. Persist selections in localStorage or state:

```typescript
const [visibleColumns, setVisibleColumns] = useState({
  route: true,
  no: true,
  code: true,
  // ...
});
```

### 🖼️ Image Gallery (LightGallery)

The Image button opens a gallery when images are available:

```typescript
images: [
  'https://example.com/image1.jpg',
  'https://example.com/image2.jpg',
]
```

Features:
- Thumbnail preview
- Lightbox view
- Keyboard navigation
- Mobile swipe gestures

### ⚡ Power Toggle

Click the power icon to activate/deactivate rows. The button color changes based on status:
- Green: Active
- Gray: Inactive

### ✅ Row Selection

- Click checkboxes to select individual rows
- Click header checkbox to select/deselect all rows
- Selected rows are highlighted in blue

## Styling

The component uses Tailwind CSS with full dark mode support. Customize styling by modifying the Tailwind classes:

```typescript
// Hover state for rows
<TableRow className={`${selectedRows.has(row.id) ? 'bg-blue-50 dark:bg-blue-950' : ''}`}>

// Editable cell hover
<TableCell className="cursor-edit hover:bg-gray-50 dark:hover:bg-gray-900">
```

## Dark Mode

The component automatically supports dark mode through Tailwind's `dark:` prefix:

```html
<!-- Light mode -->
<div className="bg-white text-gray-900">

<!-- Dark mode -->
<div className="bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-50">
```

Enable dark mode in your app:
```typescript
// In _app.tsx or layout.tsx
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);
}
```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Enter` | Save edit |
| `Escape` | Cancel edit |
| `Click` | Edit cell / Toggle checkbox |
| `Space` | Toggle row selection |

## Performance Tips

1. **Memoization**: For large datasets, wrap the component with React.memo:
```typescript
export default React.memo(FunctionTable);
```

2. **Pagination**: Implement pagination for large datasets:
```typescript
const itemsPerPage = 20;
const paginatedData = sortedData.slice(page * itemsPerPage, (page + 1) * itemsPerPage);
```

3. **Virtual Scrolling**: For 1000+ rows, use react-window or react-virtual

## Accessibility

- ✅ Keyboard navigation support
- ✅ Semantic HTML (table, thead, tbody)
- ✅ ARIA labels for buttons
- ✅ Checkbox for row selection
- ✅ Focus indicators

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Images not loading in gallery?
Ensure image URLs are correct and CORS is enabled:
```typescript
// Use proxy if needed
const imageUrl = `/api/proxy?url=${encodeURIComponent(originalUrl)}`;
```

### Styling not applied?
Make sure Tailwind CSS is configured:
```javascript
// tailwind.config.js
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
  ],
};
```

### Dark mode not working?
Add to your layout or app component:
```typescript
document.documentElement.classList.add('dark');
```

## Example with API Integration

```typescript
'use client';

import { useEffect, useState } from 'react';
import FunctionTable, { FunctionTableData } from '@/components/function-table';

export default function Page() {
  const [data, setData] = useState<FunctionTableData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch data
    fetch('/api/routes')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, []);

  const handleEdit = async (rowId: string, field: string, value: any) => {
    // Update backend
    await fetch(`/api/routes/${rowId}`, {
      method: 'PATCH',
      body: JSON.stringify({ [field]: value }),
    });

    // Update local state
    setData(prev => prev.map(row =>
      row.id === rowId ? { ...row, [field]: value } : row
    ));
  };

  if (loading) return <div>Loading...</div>;

  return <FunctionTable data={data} onEdit={handleEdit} />;
}
```

## License

MIT

## Support

For issues or feature requests, please create an issue in the repository.
