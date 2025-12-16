'use client';

import { useState } from 'react';
import FunctionTable, { FunctionTableData } from '@/components/function-table';

// Example data
const EXAMPLE_DATA: FunctionTableData[] = [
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
    images: [
      'https://images.unsplash.com/photo-1606986628025-35d57e735ae0?w=400',
      'https://images.unsplash.com/photo-1526777887039-b2ab25d1c9e8?w=400',
    ],
    info: 'Main distribution center',
    isActive: true,
  },
  {
    id: '2',
    route: 'Route B',
    no: 2,
    code: 'RT002',
    name: 'Jakarta South',
    delivery: 'Afternoon',
    kilometer: 32.8,
    langtitude: -6.2753,
    longtitude: 106.8129,
    images: [
      'https://images.unsplash.com/photo-1556740751-2d2d8c8e4c8e?w=400',
    ],
    info: 'Secondary distribution center',
    isActive: true,
  },
  {
    id: '3',
    route: 'Route C',
    no: 3,
    code: 'RT003',
    name: 'Jakarta West',
    delivery: 'Evening',
    kilometer: 28.3,
    langtitude: -6.1706,
    longtitude: 106.7418,
    images: [],
    info: 'Tertiary distribution center',
    isActive: false,
  },
  {
    id: '4',
    route: 'Route D',
    no: 4,
    code: 'RT004',
    name: 'Jakarta East',
    delivery: 'Morning',
    kilometer: 35.2,
    langtitude: -6.2388,
    longtitude: 107.0088,
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
      'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400',
    ],
    info: 'Eastern logistics hub',
    isActive: true,
  },
];

export default function FunctionTableDemo() {
  const [tableData, setTableData] = useState<FunctionTableData[]>(EXAMPLE_DATA);

  const handleEdit = (rowId: string, field: string, value: any) => {
    setTableData((prevData) =>
      prevData.map((row) =>
        row.id === rowId
          ? { ...row, [field]: value }
          : row
      )
    );
    console.log(`Edited row ${rowId}, field ${field}:`, value);
  };

  const handleImageClick = (rowId: string) => {
    console.log(`Image clicked for row ${rowId}`);
  };

  const handleInfoClick = (rowId: string) => {
    const row = tableData.find((r) => r.id === rowId);
    console.log(`Info clicked for row ${rowId}:`, row?.info);
    alert(`Route: ${row?.name}\nInfo: ${row?.info}`);
  };

  const handleDraggableClick = (rowId: string) => {
    console.log(`Draggable clicked for row ${rowId}`);
  };

  const handlePowerToggle = (rowId: string, isActive: boolean) => {
    setTableData((prevData) =>
      prevData.map((row) =>
        row.id === rowId
          ? { ...row, isActive }
          : row
      )
    );
    console.log(`Power toggled for row ${rowId}:`, isActive);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 p-8">
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Function Table</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Editable table with sorting, column visibility, and actions
          </p>
        </div>

        <FunctionTable
          data={tableData}
          onEdit={handleEdit}
          onImageClick={handleImageClick}
          onInfoClick={handleInfoClick}
          onDraggableClick={handleDraggableClick}
          onPowerToggle={handlePowerToggle}
        />
      </div>
    </div>
  );
}
