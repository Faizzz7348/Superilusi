# Function Table - Advanced Examples

This file contains advanced usage patterns and examples for the Function Table component.

## Table of Contents

1. [API Integration](#api-integration)
2. [Drag and Drop](#drag-and-drop)
3. [Custom Validation](#custom-validation)
4. [Export/Import](#exportimport)
5. [Real-time Updates](#real-time-updates)
6. [Custom Styling](#custom-styling)
7. [State Management](#state-management)

---

## API Integration

### Fetching Data from API

```typescript
'use client';

import { useEffect, useState } from 'react';
import FunctionTable, { FunctionTableData } from '@/components/function-table';

export default function DataFromAPI() {
  const [data, setData] = useState<FunctionTableData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/routes');
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        setData(data);
        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error');
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return <FunctionTable data={data} />;
}
```

### Saving Edits to API

```typescript
const handleEdit = async (rowId: string, field: string, value: any) => {
  try {
    // Save to backend
    const response = await fetch(`/api/routes/${rowId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ [field]: value }),
    });

    if (!response.ok) throw new Error('Save failed');

    // Update local state
    setData(prevData =>
      prevData.map(row =>
        row.id === rowId ? { ...row, [field]: value } : row
      )
    );

    // Show success toast
    toast.success('Updated successfully');
  } catch (error) {
    // Show error toast
    toast.error('Failed to save');
  }
};
```

### Batch Operations

```typescript
const handleBatchUpdate = async (rowIds: string[], updates: Record<string, any>) => {
  try {
    const response = await fetch('/api/routes/batch', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids: rowIds, updates }),
    });

    if (!response.ok) throw new Error('Batch update failed');

    // Update local state
    setData(prevData =>
      prevData.map(row =>
        rowIds.includes(row.id)
          ? { ...row, ...updates }
          : row
      )
    );

    toast.success(`Updated ${rowIds.length} routes`);
  } catch (error) {
    toast.error('Batch update failed');
  }
};
```

---

## Drag and Drop

### Implementing Row Reordering

```typescript
'use client';

import { useState } from 'react';
import FunctionTable, { FunctionTableData } from '@/components/function-table';
import { DndContext, DragEndEvent, closestCenter } from '@dnd-kit/core';

export default function DraggableTable() {
  const [data, setData] = useState<FunctionTableData[]>([...]);

  const handleDraggableClick = (rowId: string) => {
    // Trigger drag mode
    console.log('Drag mode activated for', rowId);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = data.findIndex(item => item.id === active.id);
    const newIndex = data.findIndex(item => item.id === over.id);

    const newData = [...data];
    const [removed] = newData.splice(oldIndex, 1);
    newData.splice(newIndex, 0, removed);

    setData(newData);

    // Persist new order
    persistRowOrder(newData);
  };

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <FunctionTable
        data={data}
        onDraggableClick={handleDraggableClick}
      />
    </DndContext>
  );
}
```

### Save Row Order

```typescript
const persistRowOrder = async (orderedData: FunctionTableData[]) => {
  try {
    await fetch('/api/routes/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        order: orderedData.map((row, index) => ({
          id: row.id,
          order: index,
        })),
      }),
    });
  } catch (error) {
    console.error('Failed to save order:', error);
  }
};
```

---

## Custom Validation

### Input Validation

```typescript
const validateEdit = (field: string, value: any): { valid: boolean; error?: string } => {
  switch (field) {
    case 'no':
      if (value <= 0) return { valid: false, error: 'Number must be positive' };
      if (!Number.isInteger(value)) return { valid: false, error: 'Must be a whole number' };
      break;

    case 'code':
      if (!/^[A-Z0-9]{2,10}$/.test(value)) {
        return { valid: false, error: 'Code must be 2-10 alphanumeric characters' };
      }
      break;

    case 'kilometer':
      if (value < 0) return { valid: false, error: 'Kilometer cannot be negative' };
      if (value > 1000) return { valid: false, error: 'Kilometer exceeds limit' };
      break;

    case 'langtitude':
    case 'longtitude':
      if (value < -90 || value > 90) {
        return { valid: false, error: 'Invalid coordinate' };
      }
      break;

    case 'name':
      if (value.trim().length < 3) {
        return { valid: false, error: 'Name must be at least 3 characters' };
      }
      break;
  }

  return { valid: true };
};

const handleEdit = (rowId: string, field: string, value: any) => {
  const validation = validateEdit(field, value);

  if (!validation.valid) {
    toast.error(validation.error);
    return;
  }

  setData(prevData =>
    prevData.map(row =>
      row.id === rowId ? { ...row, [field]: value } : row
    )
  );
};
```

---

## Export/Import

### Export to CSV

```typescript
const exportToCSV = (data: FunctionTableData[]) => {
  const headers = ['Route', 'No', 'Code', 'Name', 'Delivery', 'Kilometer', 'Lat', 'Long'];
  const rows = data.map(row => [
    row.route,
    row.no,
    row.code,
    row.name,
    row.delivery,
    row.kilometer,
    row.langtitude,
    row.longtitude,
  ]);

  const csv = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
  ].join('\n');

  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `routes-${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
};
```

### Export to JSON

```typescript
const exportToJSON = (data: FunctionTableData[]) => {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `routes-${new Date().toISOString().split('T')[0]}.json`;
  link.click();
};
```

### Import from JSON

```typescript
const importFromJSON = (file: File) => {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const json = JSON.parse(e.target?.result as string);
      setData(json);
      toast.success(`Imported ${json.length} routes`);
    } catch (error) {
      toast.error('Invalid JSON file');
    }
  };
  reader.readAsText(file);
};
```

---

## Real-time Updates

### WebSocket Integration

```typescript
'use client';

import { useEffect, useState } from 'react';
import FunctionTable, { FunctionTableData } from '@/components/function-table';

export default function RealtimeTable() {
  const [data, setData] = useState<FunctionTableData[]>([]);

  useEffect(() => {
    // Connect to WebSocket
    const ws = new WebSocket('wss://api.example.com/routes');

    ws.onopen = () => {
      console.log('Connected to real-time updates');
    };

    ws.onmessage = (event) => {
      const update = JSON.parse(event.data);

      setData(prevData => {
        switch (update.type) {
          case 'update':
            // Update existing row
            return prevData.map(row =>
              row.id === update.data.id
                ? { ...row, ...update.data }
                : row
            );

          case 'add':
            // Add new row
            return [...prevData, update.data];

          case 'remove':
            // Remove row
            return prevData.filter(row => row.id !== update.data.id);

          default:
            return prevData;
        }
      });
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    return () => ws.close();
  }, []);

  return <FunctionTable data={data} />;
}
```

---

## Custom Styling

### Theme Customization

```typescript
'use client';

import FunctionTable from '@/components/function-table';
import './custom-theme.css';

export default function ThemedTable() {
  return (
    <div className="custom-theme">
      <FunctionTable data={data} />
    </div>
  );
}
```

### Custom Theme CSS

```css
/* custom-theme.css */
.custom-theme {
  --primary-color: #6366f1;
  --primary-dark: #4f46e5;
  --success-color: #10b981;
  --border-color: #e5e7eb;
}

.custom-theme .function-table-container {
  border-color: var(--border-color);
}

.custom-theme button:hover {
  background-color: var(--primary-color);
  color: white;
}
```

---

## State Management

### Using Zustand for Complex State

```typescript
import { create } from 'zustand';
import { FunctionTableData } from '@/types';

interface TableStore {
  data: FunctionTableData[];
  setData: (data: FunctionTableData[]) => void;
  updateRow: (id: string, field: string, value: any) => void;
  deleteRow: (id: string) => void;
  addRow: (row: FunctionTableData) => void;
}

export const useTableStore = create<TableStore>((set) => ({
  data: [],

  setData: (data) => set({ data }),

  updateRow: (id, field, value) =>
    set((state) => ({
      data: state.data.map((row) =>
        row.id === id ? { ...row, [field]: value } : row
      ),
    })),

  deleteRow: (id) =>
    set((state) => ({
      data: state.data.filter((row) => row.id !== id),
    })),

  addRow: (row) =>
    set((state) => ({
      data: [...state.data, row],
    })),
}));

// Usage in component
export default function TablePage() {
  const { data, updateRow } = useTableStore();

  return (
    <FunctionTable
      data={data}
      onEdit={(rowId, field, value) => updateRow(rowId, field, value)}
    />
  );
}
```

### Using React Context

```typescript
import { createContext, useContext, useState, ReactNode } from 'react';
import { FunctionTableData } from '@/types';

interface TableContextType {
  data: FunctionTableData[];
  updateRow: (id: string, field: string, value: any) => void;
}

const TableContext = createContext<TableContextType | undefined>(undefined);

export function TableProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<FunctionTableData[]>([]);

  const updateRow = (id: string, field: string, value: any) => {
    setData(prevData =>
      prevData.map(row =>
        row.id === id ? { ...row, [field]: value } : row
      )
    );
  };

  return (
    <TableContext.Provider value={{ data, updateRow }}>
      {children}
    </TableContext.Provider>
  );
}

export function useTable() {
  const context = useContext(TableContext);
  if (!context) throw new Error('useTable must be used within TableProvider');
  return context;
}

// Usage
export default function Page() {
  const { data, updateRow } = useTable();

  return (
    <FunctionTable
      data={data}
      onEdit={(rowId, field, value) => updateRow(rowId, field, value)}
    />
  );
}
```

---

## Advanced Features

### Multi-Language Support

```typescript
const messages = {
  en: {
    columns: 'Columns',
    route: 'Route',
    no: 'Number',
    code: 'Code',
    name: 'Name',
    delivery: 'Delivery',
    kilometer: 'Kilometers',
    langtitude: 'Latitude',
    longtitude: 'Longitude',
    action: 'Actions',
  },
  id: {
    columns: 'Kolom',
    route: 'Rute',
    no: 'Nomor',
    code: 'Kode',
    name: 'Nama',
    delivery: 'Pengiriman',
    kilometer: 'Kilometer',
    langtitude: 'Lintang',
    longtitude: 'Bujur',
    action: 'Tindakan',
  },
};

export default function MultiLanguageTable() {
  const [language, setLanguage] = useState('en');
  const t = messages[language as keyof typeof messages];

  return (
    <div>
      <select onChange={(e) => setLanguage(e.target.value)}>
        <option value="en">English</option>
        <option value="id">Bahasa Indonesia</option>
      </select>
      {/* Table with translated labels */}
    </div>
  );
}
```

---

For more examples and use cases, check the main DOCUMENTATION.md file!
