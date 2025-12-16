'use client';

import { useState } from 'react';
import FunctionTable, { FunctionTableData } from '../FunctionTable';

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
    info: 'Main distribution center - Central Jakarta',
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
    info: 'Secondary distribution center - South Jakarta',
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
    info: 'Tertiary distribution center - West Jakarta',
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
    info: 'Eastern logistics hub - East Jakarta',
    isActive: true,
  },
  {
    id: '5',
    route: 'Route E',
    no: 5,
    code: 'RT005',
    name: 'Jakarta North',
    delivery: 'Afternoon',
    kilometer: 22.5,
    langtitude: -6.1453,
    longtitude: 106.8270,
    images: [
      'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400',
    ],
    info: 'Northern distribution center - North Jakarta',
    isActive: true,
  },
];

export default function Page() {
  const [tableData, setTableData] = useState<FunctionTableData[]>(EXAMPLE_DATA);

  const handleEdit = (rowId: string, field: string, value: any) => {
    setTableData((prevData) =>
      prevData.map((row) =>
        row.id === rowId
          ? { ...row, [field]: value }
          : row
      )
    );
    console.log(`Updated row ${rowId}, field ${field}:`, value);
  };

  const handleImageClick = (rowId: string) => {
    const row = tableData.find(r => r.id === rowId);
    console.log(`Image clicked for row ${rowId}`, row?.name);
  };

  const handleInfoClick = (rowId: string) => {
    const row = tableData.find((r) => r.id === rowId);
    console.log(`Info clicked for row ${rowId}:`, row?.info);
    alert(`📍 ${row?.name}\n\n${row?.info}`);
  };

  const handleDraggableClick = (rowId: string) => {
    const row = tableData.find(r => r.id === rowId);
    console.log(`Draggable clicked for row ${rowId}`, row?.name);
  };

  const handlePowerToggle = (rowId: string, isActive: boolean) => {
    setTableData((prevData) =>
      prevData.map((row) =>
        row.id === rowId
          ? { ...row, isActive }
          : row
      )
    );
    const row = tableData.find(r => r.id === rowId);
    console.log(`Power toggled for row ${rowId} (${row?.name}):`, isActive ? 'ON' : 'OFF');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">📦 Delivery Routes Manager</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Advanced table with inline editing, sorting, column visibility, and image gallery
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Routes</p>
            <p className="text-3xl font-bold">{tableData.length}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">Active Routes</p>
            <p className="text-3xl font-bold text-green-600">{tableData.filter(r => r.isActive).length}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Distance</p>
            <p className="text-3xl font-bold">{tableData.reduce((sum, r) => sum + r.kilometer, 0).toFixed(1)} km</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">Avg Distance</p>
            <p className="text-3xl font-bold">{(tableData.reduce((sum, r) => sum + r.kilometer, 0) / tableData.length).toFixed(1)} km</p>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Routes Table</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              💡 Click any cell to edit • Click column headers to sort • Use "Columns" button to toggle visibility
            </p>
          </div>
          <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-6">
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

        {/* Instructions */}
        <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">How to Use</h3>
          <ul className="space-y-2 text-blue-800 dark:text-blue-200">
            <li>✏️ <strong>Edit:</strong> Click any cell to edit, press Enter to save or Escape to cancel</li>
            <li>🔄 <strong>Sort:</strong> Click column headers to sort ascending/descending</li>
            <li>👁️ <strong>Toggle Columns:</strong> Click "Columns" button to show/hide columns</li>
            <li>☑️ <strong>Select Rows:</strong> Check boxes to select rows (highlighted in blue)</li>
            <li>🖼️ <strong>View Images:</strong> Click image button to view gallery with LightGallery</li>
            <li>ℹ️ <strong>View Info:</strong> Click info button to see route details</li>
            <li>☰ <strong>Drag Handle:</strong> Click drag icon for reordering (ready for integration)</li>
            <li>⚡ <strong>Power Toggle:</strong> Click power button to activate/deactivate routes (green = active)</li>
          </ul>
        </div>

        {/* Footer */}
        <div className="text-center text-sm text-gray-600 dark:text-gray-400 py-4">
          <p>Function Table Component Demo • Made with React, TypeScript, and shadcn/ui</p>
        </div>
      </div>
    </div>
  );
}
