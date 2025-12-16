import React, { useState, useMemo } from 'react';
import {
  ChevronUp,
  ChevronDown,
  Image,
  Info,
  GripVertical,
  Power,
  Settings2,
} from 'lucide-react';
import 'lightgallery/css/lightgallery.css';
import LightGallery from 'lightgallery';

export interface FunctionTableData {
  id: string;
  route: string;
  no: number;
  code: string;
  name: string;
  delivery: string;
  kilometer: number;
  langtitude: number;
  longtitude: number;
  images?: string[];
  info?: string;
  isActive?: boolean;
}

interface ColumnVisibility {
  route: boolean;
  no: boolean;
  code: boolean;
  name: boolean;
  delivery: boolean;
  kilometer: boolean;
  langtitude: boolean;
  longtitude: boolean;
  action: boolean;
}

interface SortConfig {
  key: keyof FunctionTableData;
  direction: 'asc' | 'desc';
}

interface FunctionTableProps {
  data: FunctionTableData[];
  onEdit?: (rowId: string, field: string, value: any) => void;
  onImageClick?: (rowId: string) => void;
  onInfoClick?: (rowId: string) => void;
  onDraggableClick?: (rowId: string) => void;
  onPowerToggle?: (rowId: string, isActive: boolean) => void;
}

const defaultColumnVisibility: ColumnVisibility = {
  route: true,
  no: true,
  code: true,
  name: true,
  delivery: true,
  kilometer: true,
  langtitude: true,
  longtitude: true,
  action: true,
};

const FunctionTable: React.FC<FunctionTableProps> = ({
  data,
  onEdit,
  onImageClick,
  onInfoClick,
  onDraggableClick,
  onPowerToggle,
}) => {
  const [columnVisibility, setColumnVisibility] = useState<ColumnVisibility>(
    defaultColumnVisibility
  );
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);
  const [editingCell, setEditingCell] = useState<{
    id: string;
    field: string;
  } | null>(null);
  const [editValue, setEditValue] = useState('');
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [showColumnMenu, setShowColumnMenu] = useState(false);

  // Sorting logic
  const sortedData = useMemo(() => {
    let sorted = [...data];
    if (sortConfig) {
      sorted.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (aValue === bValue) return 0;
        if (aValue === null || aValue === undefined) return 1;
        if (bValue === null || bValue === undefined) return -1;

        if (typeof aValue === 'string') {
          return sortConfig.direction === 'asc'
            ? aValue.localeCompare(bValue as string)
            : (bValue as string).localeCompare(aValue);
        }

        return sortConfig.direction === 'asc'
          ? (aValue as number) - (bValue as number)
          : (bValue as number) - (aValue as number);
      });
    }
    return sorted;
  }, [data, sortConfig]);

  const handleSort = (key: keyof FunctionTableData) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig?.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const toggleColumnVisibility = (column: keyof ColumnVisibility) => {
    setColumnVisibility((prev) => ({
      ...prev,
      [column]: !prev[column],
    }));
  };

  const toggleAllColumns = (show: boolean) => {
    setColumnVisibility({
      route: show,
      no: show,
      code: show,
      name: show,
      delivery: show,
      kilometer: show,
      langtitude: show,
      longtitude: show,
      action: show,
    });
  };

  const handleCellClick = (id: string, field: string, value: any) => {
    setEditingCell({ id, field });
    setEditValue(String(value));
  };

  const handleSaveEdit = (id: string, field: string) => {
    if (onEdit) {
      const numValue = ['kilometer', 'langtitude', 'longtitude', 'no'].includes(
        field
      )
        ? parseFloat(editValue)
        : editValue;
      onEdit(id, field, numValue);
    }
    setEditingCell(null);
  };

  const toggleRowSelection = (id: string) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRows(newSelected);
  };

  const toggleAllRows = () => {
    if (selectedRows.size === sortedData.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(sortedData.map((row) => row.id)));
    }
  };

  const handleImageClick = (rowId: string, images?: string[]) => {
    if (images && images.length > 0) {
      const container = document.getElementById(`gallery-${rowId}`);
      if (container) {
        try {
          const lightGallery = new LightGallery(container, {
            speed: 500,
            dynamic: true,
            dynamicEl: images.map((img) => ({
              src: img,
              thumb: img,
            })),
          });
          lightGallery.openGallery(0);
        } catch (error) {
          console.error('LightGallery initialization error:', error);
          // Fallback: just open first image in new tab
          window.open(images[0], '_blank');
        }
      }
    }
    onImageClick?.(rowId);
  };

  const SortHeader = ({ column, label }: { column: keyof FunctionTableData; label: string }) => (
    <th
      className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-100 cursor-pointer select-none hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      onClick={() => handleSort(column)}
    >
      <div className="flex items-center gap-2">
        <span>{label}</span>
        {sortConfig?.key === column &&
          (sortConfig.direction === 'asc' ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          ))}
      </div>
    </th>
  );

  const EditableCell = ({
    id,
    field,
    value,
  }: {
    id: string;
    field: string;
    value: any;
  }) => {
    const isEditing =
      editingCell?.id === id && editingCell?.field === field;

    if (isEditing) {
      return (
        <td className="px-4 py-2">
          <input
            autoFocus
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={() => handleSaveEdit(id, field)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSaveEdit(id, field);
              } else if (e.key === 'Escape') {
                setEditingCell(null);
              }
            }}
            className="w-full px-2 py-1 text-sm border border-blue-500 rounded bg-blue-50 dark:bg-blue-950 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </td>
      );
    }

    return (
      <td
        onClick={() => handleCellClick(id, field, value)}
        className="px-4 py-2 text-sm text-gray-900 dark:text-gray-100 cursor-text hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
      >
        {typeof value === 'number' ? value.toFixed(2) : value}
      </td>
    );
  };

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {selectedRows.size} selected
          </span>
        </div>

        <div className="relative">
          <button
            onClick={() => setShowColumnMenu(!showColumnMenu)}
            className="inline-flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <Settings2 className="h-4 w-4" />
            Columns
          </button>

          {showColumnMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-lg z-10">
              <div className="p-2">
                <label className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded cursor-pointer font-bold">
                  <input
                    type="checkbox"
                    checked={Object.values(columnVisibility).every((v) => v)}
                    onChange={(e) => toggleAllColumns(e.target.checked)}
                    className="rounded"
                  />
                  Toggle All
                </label>
                <hr className="my-1 border-gray-300 dark:border-gray-600" />
                {Object.entries(columnVisibility).map(([col, visible]) => (
                  <label key={col} className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded cursor-pointer">
                    <input
                      type="checkbox"
                      checked={visible}
                      onChange={() => toggleColumnVisibility(col as keyof ColumnVisibility)}
                      className="rounded"
                    />
                    {col.charAt(0).toUpperCase() + col.slice(1)}
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="border border-gray-300 dark:border-gray-600 rounded-lg overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-300 dark:border-gray-600">
            <tr>
              <th className="px-4 py-3 w-12">
                <input
                  type="checkbox"
                  checked={selectedRows.size === sortedData.length && sortedData.length > 0}
                  onChange={() => toggleAllRows()}
                  className="rounded"
                />
              </th>
              {columnVisibility.route && (
                <SortHeader column="route" label="Route" />
              )}
              {columnVisibility.no && <SortHeader column="no" label="No" />}
              {columnVisibility.code && (
                <SortHeader column="code" label="Code" />
              )}
              {columnVisibility.name && (
                <SortHeader column="name" label="Name" />
              )}
              {columnVisibility.delivery && (
                <SortHeader column="delivery" label="Delivery" />
              )}
              {columnVisibility.kilometer && (
                <SortHeader column="kilometer" label="Kilometer" />
              )}
              {columnVisibility.langtitude && (
                <SortHeader column="langtitude" label="Langtitude" />
              )}
              {columnVisibility.longtitude && (
                <SortHeader column="longtitude" label="Longtitude" />
              )}
              {columnVisibility.action && (
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-100">
                  Action
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row) => (
              <tr
                key={row.id}
                className={`border-b border-gray-300 dark:border-gray-600 ${selectedRows.has(row.id) ? 'bg-blue-50 dark:bg-blue-950' : 'hover:bg-gray-50 dark:hover:bg-gray-800'} transition-colors`}
              >
                <td className="px-4 py-2">
                  <input
                    type="checkbox"
                    checked={selectedRows.has(row.id)}
                    onChange={() => toggleRowSelection(row.id)}
                    className="rounded"
                  />
                </td>
                {columnVisibility.route && (
                  <EditableCell id={row.id} field="route" value={row.route} />
                )}
                {columnVisibility.no && (
                  <EditableCell id={row.id} field="no" value={row.no} />
                )}
                {columnVisibility.code && (
                  <EditableCell id={row.id} field="code" value={row.code} />
                )}
                {columnVisibility.name && (
                  <EditableCell id={row.id} field="name" value={row.name} />
                )}
                {columnVisibility.delivery && (
                  <EditableCell
                    id={row.id}
                    field="delivery"
                    value={row.delivery}
                  />
                )}
                {columnVisibility.kilometer && (
                  <EditableCell
                    id={row.id}
                    field="kilometer"
                    value={row.kilometer}
                  />
                )}
                {columnVisibility.langtitude && (
                  <EditableCell
                    id={row.id}
                    field="langtitude"
                    value={row.langtitude}
                  />
                )}
                {columnVisibility.longtitude && (
                  <EditableCell
                    id={row.id}
                    field="longtitude"
                    value={row.longtitude}
                  />
                )}
                {columnVisibility.action && (
                  <td className="px-4 py-2">
                    <div className="flex items-center gap-2">
                      {/* Image Gallery Button */}
                      <div id={`gallery-${row.id}`} className="hidden" />
                      <button
                        onClick={() =>
                          handleImageClick(row.id, row.images)
                        }
                        title="View Images"
                        className="h-8 w-8 p-0 flex items-center justify-center hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        <Image className="h-4 w-4" />
                      </button>

                      {/* Info Button */}
                      <button
                        onClick={() => onInfoClick?.(row.id)}
                        title="Show Info"
                        className="h-8 w-8 p-0 flex items-center justify-center hover:text-green-600 dark:hover:text-green-400 transition-colors"
                      >
                        <Info className="h-4 w-4" />
                      </button>

                      {/* Draggable Button */}
                      <button
                        onClick={() => onDraggableClick?.(row.id)}
                        title="Drag Row"
                        className="h-8 w-8 p-0 flex items-center justify-center hover:text-gray-600 dark:hover:text-gray-300 cursor-grab active:cursor-grabbing transition-colors"
                      >
                        <GripVertical className="h-4 w-4" />
                      </button>

                      {/* Power Toggle Button */}
                      <button
                        onClick={() => {
                          const newState = !row.isActive;
                          onPowerToggle?.(row.id, newState);
                        }}
                        title={row.isActive ? 'Turn Off' : 'Turn On'}
                        className={`h-8 w-8 p-0 flex items-center justify-center transition-colors ${
                          row.isActive
                            ? 'text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300'
                            : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                        }`}
                      >
                        <Power className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary */}
      <div className="text-sm text-gray-600 dark:text-gray-400">
        Showing {sortedData.length} of {data.length} rows
      </div>
    </div>
  );
};

export default FunctionTable;
