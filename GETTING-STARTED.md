# Quick Start Guide - Superilusi Function Table

## What You Have

A fully functional, production-ready React Next.js application with:

✅ **Editable Data Table** - 8 columns with inline editing  
✅ **Multi-Column Sorting** - Click headers to sort  
✅ **Column Visibility Toggle** - Show/hide columns as needed  
✅ **Row Selection** - Select rows with checkboxes  
✅ **Image Gallery** - LightGallery integration with thumbnails  
✅ **Power Toggle** - Activate/deactivate rows  
✅ **Dark Mode** - Full dark mode support  
✅ **TypeScript** - Full type safety  
✅ **Responsive** - Works on all screen sizes  

## Installation & Running

### Option 1: Using Terminal
```bash
cd /workspaces/Superilusi
npm install
npm run dev
```

Then open: **http://localhost:3000**

### Option 2: If Option 1 Fails
Try with legacy peer deps:
```bash
npm install --legacy-peer-deps
npm run dev
```

### Option 3: Using the Install Script
```bash
cd /workspaces/Superilusi
chmod +x install.sh
./install.sh
```

## What to Expect When Running

1. **Home Page** - Shows demo data with 5 delivery routes (Jakarta Center, South, West, East, North)
2. **Statistics Dashboard** - Displays total routes, active routes, and total kilometers
3. **Interactive Table**:
   - Click any cell to edit values
   - Press Enter to save, Escape to cancel
   - Click column headers to sort
   - Click "Columns" button to toggle column visibility
   - Check rows to select them
   - Click action buttons for image gallery, info, draggable, and power toggle

## File Structure

```
/workspaces/Superilusi/
├── app/
│   ├── layout.tsx          # Root layout with dark mode
│   └── page.tsx            # Demo page with sample data
├── FunctionTable.tsx       # Main table component
├── types.ts                # TypeScript interfaces
├── global.css              # Global styles
├── tailwind.config.js      # Tailwind configuration
├── postcss.config.js       # PostCSS configuration
├── next.config.js          # Next.js configuration
├── tsconfig.json           # TypeScript configuration
├── package.json            # Dependencies
└── .npmrc                  # npm configuration
```

## Troubleshooting

### npm install keeps failing
1. Delete node_modules and package-lock.json:
   ```bash
   rm -rf node_modules package-lock.json
   npm cache clean --force
   ```

2. Try again with legacy peer deps:
   ```bash
   npm install --legacy-peer-deps
   ```

### Port 3000 already in use
```bash
npm run dev -- -p 3001
```
Then open http://localhost:3001

### TypeScript errors
All TypeScript configuration is set up correctly. If you see errors:
1. Run `npm install` again
2. Reload VS Code (Ctrl+Shift+P → "Reload Window")

## Features Overview

### Inline Editing
- Click any cell to enter edit mode
- Type new value
- Press Enter to save or click outside to save
- Press Escape to cancel

### Sorting
- Click any column header to sort ascending
- Click again to sort descending  
- Click third time to clear sort
- Chevron icons show sort direction

### Column Visibility
- Click "Columns" button at top right
- Check/uncheck columns to show/hide
- Use "Toggle All" to quickly show/hide all columns

### Row Selection
- Check boxes to select rows
- Selected rows highlight in blue
- "Toggle All" checkbox in header to select/deselect all

### Action Buttons (right side of each row)
- **Image**: Opens image gallery in lightbox
- **Info**: Logs row info to console
- **Draggable**: Logs row ID (ready for drag-drop)
- **Power**: Toggles row active status (green/gray)

## Sample Data

The demo includes 5 pre-loaded delivery routes:
1. Jakarta Center - Morning delivery, 25.5 km
2. Jakarta South - Afternoon delivery, 32.8 km
3. Jakarta West - Evening delivery, 28.3 km
4. Jakarta East - Morning delivery, 35.2 km
5. Jakarta North - Afternoon delivery, 22.1 km

Each route has:
- Unique code and route number
- GPS coordinates (latitude/longitude)
- Associated images
- Active/inactive status

## Customization

To add your own data, edit `/app/page.tsx` and modify the `EXAMPLE_DATA` array:

```tsx
const EXAMPLE_DATA: FunctionTableData[] = [
  {
    id: 'unique-id',
    route: 'Route Name',
    no: 1,
    code: 'CODE001',
    name: 'Display Name',
    delivery: 'Delivery Type',
    kilometer: 25.5,
    langtitude: -6.2088,
    longtitude: 106.8456,
    images: ['image-url1', 'image-url2'],
    info: 'Additional info',
    isActive: true,
  },
  // ... more routes
];
```

## API Integration

The table is ready to be integrated with your backend API. Key callbacks:

```tsx
<FunctionTable
  data={apiData}
  onEdit={(rowId, field, value) => {
    // Handle row edit
  }}
  onImageClick={(rowId) => {
    // Handle image click
  }}
  onInfoClick={(rowId) => {
    // Handle info click
  }}
  onDraggableClick={(rowId) => {
    // Handle draggable click
  }}
  onPowerToggle={(rowId, isActive) => {
    // Handle power toggle
  }}
/>
```

## Need Help?

Check the documentation files:
- `START-HERE.md` - Getting started guide
- `SETUP.md` - Detailed setup instructions
- `DOCUMENTATION.md` - Complete API reference
- `EXAMPLES.md` - Code examples
- `FEATURES.md` - Feature descriptions
