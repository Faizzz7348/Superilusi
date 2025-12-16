/**
 * Function Table Component - Type Definitions
 */

/**
 * Represents a single row of function/delivery data
 */
export interface FunctionTableData {
  /** Unique identifier for the row */
  id: string;

  /** Route identifier/name */
  route: string;

  /** Sequential number */
  no: number;

  /** Route or location code */
  code: string;

  /** Route or location name */
  name: string;

  /** Delivery time window (e.g., "Morning", "Afternoon", "Evening") */
  delivery: string;

  /** Distance in kilometers */
  kilometer: number;

  /** Latitude coordinate */
  langtitude: number;

  /** Longitude coordinate */
  longtitude: number;

  /** Array of image URLs for the gallery */
  images?: string[];

  /** Additional information about the route */
  info?: string;

  /** Whether the route is currently active */
  isActive?: boolean;
}

/**
 * Tracks which columns are visible in the table
 */
export interface ColumnVisibility {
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

/**
 * Configuration for table sorting
 */
export interface SortConfig {
  /** Column key to sort by */
  key: keyof FunctionTableData;

  /** Sort direction */
  direction: 'asc' | 'desc';
}

/**
 * Editing state for a single cell
 */
export interface EditingCell {
  /** ID of the row being edited */
  id: string;

  /** Field name being edited */
  field: string;
}

/**
 * Props for the FunctionTable component
 */
export interface FunctionTableProps {
  /** Array of data rows to display */
  data: FunctionTableData[];

  /**
   * Callback fired when a cell value is edited
   * @param rowId - The ID of the edited row
   * @param field - The field name that was edited
   * @param value - The new value (auto-converted to number for numeric fields)
   */
  onEdit?: (rowId: string, field: string, value: any) => void;

  /**
   * Callback fired when the Image button is clicked
   * @param rowId - The ID of the row
   */
  onImageClick?: (rowId: string) => void;

  /**
   * Callback fired when the Info button is clicked
   * @param rowId - The ID of the row
   */
  onInfoClick?: (rowId: string) => void;

  /**
   * Callback fired when the Draggable button is clicked
   * @param rowId - The ID of the row
   */
  onDraggableClick?: (rowId: string) => void;

  /**
   * Callback fired when the Power button is toggled
   * @param rowId - The ID of the row
   * @param isActive - The new active state
   */
  onPowerToggle?: (rowId: string, isActive: boolean) => void;
}

/**
 * Action button configuration
 */
export interface ActionButton {
  /** Button label/title */
  label: string;

  /** Icon component */
  icon: React.ReactNode;

  /** Button click handler */
  onClick: (rowId: string) => void;

  /** Optional custom styling */
  className?: string;

  /** Tooltip text */
  title?: string;
}

/**
 * Table state management
 */
export interface TableState {
  /** Currently selected rows */
  selectedRows: Set<string>;

  /** Column visibility settings */
  columnVisibility: ColumnVisibility;

  /** Current sort configuration */
  sortConfig: SortConfig | null;

  /** Current editing cell */
  editingCell: EditingCell | null;

  /** Value being edited */
  editValue: string;
}

/**
 * Optional table configuration
 */
export interface TableConfig {
  /** Enable row selection */
  enableRowSelection?: boolean;

  /** Enable column visibility toggle */
  enableColumnVisibility?: boolean;

  /** Enable sorting */
  enableSorting?: boolean;

  /** Enable inline editing */
  enableEditing?: boolean;

  /** Custom row class name */
  rowClassName?: string;

  /** Custom header class name */
  headerClassName?: string;

  /** Rows per page (for pagination) */
  rowsPerPage?: number;

  /** Whether to show action buttons */
  showActionButtons?: boolean;

  /** Which action buttons to show */
  visibleActions?: ('image' | 'info' | 'draggable' | 'power')[];
}

/**
 * Gallery configuration for LightGallery
 */
export interface GalleryConfig {
  /** Speed of animations in ms */
  speed?: number;

  /** Enable thumbnail plugin */
  enableThumbnails?: boolean;

  /** Enable autoplay */
  enableAutoplay?: boolean;

  /** Autoplay delay in ms */
  autoplayDelay?: number;
}

/**
 * Table event handlers
 */
export interface TableEventHandlers {
  /** Handle row edit */
  handleEdit?: (rowId: string, field: string, value: any) => void | Promise<void>;

  /** Handle image button click */
  handleImageClick?: (rowId: string) => void | Promise<void>;

  /** Handle info button click */
  handleInfoClick?: (rowId: string) => void | Promise<void>;

  /** Handle draggable button click */
  handleDraggableClick?: (rowId: string) => void | Promise<void>;

  /** Handle power toggle */
  handlePowerToggle?: (rowId: string, isActive: boolean) => void | Promise<void>;

  /** Handle row selection change */
  handleRowSelectionChange?: (selectedRows: Set<string>) => void;

  /** Handle column visibility change */
  handleColumnVisibilityChange?: (visibility: ColumnVisibility) => void;

  /** Handle sort change */
  handleSortChange?: (sortConfig: SortConfig | null) => void;
}

/**
 * Utility type for extracting keys of a specific type
 */
export type KeysOfType<T, U> = {
  [K in keyof T]: T[K] extends U ? K : never;
}[keyof T];

/**
 * Numeric field keys
 */
export type NumericFields = KeysOfType<FunctionTableData, number>;

/**
 * String field keys
 */
export type StringFields = KeysOfType<FunctionTableData, string>;
