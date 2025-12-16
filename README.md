# Superilusi - Function Table Component

A modern, feature-rich editable data table component built with React, TypeScript, and shadcn/ui design patterns.

## 🎯 Features

- **📝 Inline Editing**: Click cells to edit data in place (Enter to save, Escape to cancel)
- **🔄 Sorting**: Click column headers to sort ascending/descending
- **👁️ Column Visibility**: Toggle column visibility with a dropdown menu
- **🖼️ Image Gallery**: View images with LightGallery integration
- **ℹ️ Info Button**: Display row information
- **🤝 Draggable Handle**: Reorder rows with drag handle
- **⚡ Power Toggle**: Activate/deactivate rows with visual feedback
- **✅ Row Selection**: Multi-select rows with checkboxes
- **🎨 Dark Mode**: Full dark/light theme support
- **📱 Responsive**: Works on desktop and mobile devices
- **♿ Accessible**: Keyboard navigation and semantic HTML

## 📊 Table Columns

| Column | Type | Description |
|--------|------|-------------|
| Route | string | Route identifier |
| No | number | Sequential number |
| Code | string | Route code |
| Name | string | Route/Location name |
| Delivery | string | Delivery time window |
| Kilometer | number | Distance in kilometers |
| Langtitude | number | Latitude coordinate |
| Longtitude | number | Longitude coordinate |
| Action | buttons | Image, Info, Draggable, Power buttons |

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup shadcn/ui Components
```bash
npx shadcn-ui@latest add table button checkbox dropdown-menu input
```

### 3. Use Component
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
    images: ['https://example.com/image.jpg'],
    isActive: true,
  },
];

export default function Page() {
  return <FunctionTable data={data} />;
}
```

## 📚 Files

| File | Purpose |
|------|---------|
| [FunctionTable.tsx](FunctionTable.tsx) | Main table component |
| [FunctionTableDemo.tsx](FunctionTableDemo.tsx) | Demo/usage examples |
| [DOCUMENTATION.md](DOCUMENTATION.md) | Full API documentation |
| [SETUP.md](SETUP.md) | Installation & setup guide |
| [package.json](package.json) | Dependencies |

## 🎨 Design System

Built with:
- [shadcn/ui](https://ui.shadcn.com/) - Component library
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Radix UI](https://www.radix-ui.com/) - Accessible primitives
- [Lucide React](https://lucide.dev/) - Icons
- [LightGallery](https://www.lightgalleryjs.com/) - Image gallery

## 💡 Key Capabilities

### Edit Mode
Click any data cell to enter edit mode. Type new value and press Enter to save or Escape to cancel.

### Sorting
Click column headers to sort. Multiple clicks toggle between ascending → descending → no sort.

### Column Visibility
Click the "Columns" button to show/hide any column. Useful for different display scenarios.

### Image Gallery
The Image button displays images in a lightbox with thumbnails. Supports keyboard navigation and mobile swipe.

### Power Toggle
The power button activates/deactivates rows. Visual feedback with color changes (green=active, gray=inactive).

### Row Selection
Select multiple rows using checkboxes. All selected rows are highlighted in blue.

## 📖 Documentation

- **[SETUP.md](SETUP.md)** - Installation and configuration
- **[DOCUMENTATION.md](DOCUMENTATION.md)** - Complete API reference and examples
- **[FunctionTableDemo.tsx](FunctionTableDemo.tsx)** - Working example with sample data

## 🔧 Props

```typescript
interface FunctionTableProps {
  data: FunctionTableData[];
  onEdit?: (rowId: string, field: string, value: any) => void;
  onImageClick?: (rowId: string) => void;
  onInfoClick?: (rowId: string) => void;
  onDraggableClick?: (rowId: string) => void;
  onPowerToggle?: (rowId: string, isActive: boolean) => void;
}
```

## 🎮 Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Enter | Save edit |
| Escape | Cancel edit |
| Space | Toggle checkbox |
| Tab | Navigate between cells |

## 🌓 Dark Mode

Component automatically supports dark mode through Tailwind CSS `dark:` classes. Enable with:

```typescript
document.documentElement.classList.add('dark');
```

## 📱 Responsive Design

- Mobile-optimized buttons and spacing
- Touch-friendly checkboxes and dropdowns
- Responsive column widths
- Swipe support in image gallery

## 🎯 Use Cases

- ✅ Delivery route management
- ✅ Fleet tracking dashboard
- ✅ Location/GPS coordinate management
- ✅ Logistics data entry
- ✅ Route performance analytics
- ✅ Employee shift management

## 💾 Data Persistence

Example with API integration:

```typescript
const handleEdit = async (rowId: string, field: string, value: any) => {
  await fetch(`/api/routes/${rowId}`, {
    method: 'PATCH',
    body: JSON.stringify({ [field]: value }),
  });
  setData(prev => prev.map(row =>
    row.id === rowId ? { ...row, [field]: value } : row
  ));
};
```

## ⚡ Performance

- Optimized sorting with memoization
- Efficient re-renders using React hooks
- CSS animations for smooth transitions
- Lightweight image gallery integration

## 🤝 Contributing

Feel free to extend this component with:
- Pagination
- Export to CSV/Excel
- Date picker for delivery times
- Map view for coordinates
- Real-time sync with backend

## 📄 License

MIT

## 🆘 Support

See [DOCUMENTATION.md](DOCUMENTATION.md) for troubleshooting and advanced usage.

---

**Made with ❤️ using React, TypeScript, and shadcn/ui**