"use client";

import React, {
  type ChangeEvent,
  type ComponentType,
  type ReactNode,
  useEffect,
  useMemo,
  useState,
} from "react";

export type DynamicTableAlign = "left" | "center" | "right";

export type DynamicTableCellType =
  | "text"
  | "number"
  | "date"
  | "select"
  | "status"
  | "checkbox"
  | "media"
  | "file"
  | "email"
  | "phone"
  | "url";

export type DynamicTableMediaKind =
  | "image"
  | "video"
  | "pdf"
  | "document"
  | "file";

export interface DynamicTableMediaItem {
  id: string;
  name: string;
  url: string;
  type: string;
  kind: DynamicTableMediaKind;
  size?: number;
  file?: File;
  isLocal?: boolean;
}

export interface DynamicTableSelectOption {
  label: string;
  value: string | number | boolean;
  color?: string;
}

export interface DynamicTableColumn<T extends Record<string, unknown>> {
  key: string;
  title: string;
  dataIndex?: keyof T;
  type?: DynamicTableCellType;
  options?: Array<DynamicTableSelectOption>;
  accept?: string;
  multiple?: boolean;
  editable?: boolean;
  headerEditable?: boolean;
  placeholder?: string;
  render?: (
    value: T[keyof T] | undefined,
    row: T,
    rowIndex: number,
  ) => ReactNode;
  width?: string;
  align?: DynamicTableAlign;
  className?: string;
  headerClassName?: string;
}

export interface DynamicTableRowAction<T extends Record<string, unknown>> {
  label: string;
  icon?: ComponentType<{ size?: number; className?: string }>;
  onClick: (row: T) => void;
  disabled?: (row: T) => boolean;
  className?: string;
}

export interface DynamicTableEmptyState {
  title: string;
  description?: string;
  action?: ReactNode;
}

export interface DynamicTableTitleChangeParams {
  title: string;
}

export interface DynamicTableDescriptionChangeParams {
  description: string;
}

export interface DynamicTableCellChangeParams<
  T extends Record<string, unknown>,
> {
  row: T;
  rowIndex: number;
  column: DynamicTableColumn<T>;
  value: unknown;
  rows: T[];
}

export interface DynamicTableHeaderChangeParams<
  T extends Record<string, unknown>,
> {
  column: DynamicTableColumn<T>;
  title: string;
  columns: Array<DynamicTableColumn<T>>;
}

export interface DynamicTableAddRowParams<T extends Record<string, unknown>> {
  row: T;
  rowIndex: number;
  rows: T[];
}

export interface DynamicTableDeleteRowParams<
  T extends Record<string, unknown>,
> {
  row: T;
  rowIndex: number;
  rows: T[];
}

export interface DynamicTableMediaChangeParams<
  T extends Record<string, unknown>,
> {
  row: T;
  rowIndex: number;
  column: DynamicTableColumn<T>;
  media: Array<DynamicTableMediaItem>;
  rows: T[];
}

export interface DynamicTableAddColumnParams<
  T extends Record<string, unknown>,
> {
  column: DynamicTableColumn<T>;
  columns: Array<DynamicTableColumn<T>>;
  rows: T[];
}

export interface DynamicTableDeleteColumnParams<
  T extends Record<string, unknown>,
> {
  column: DynamicTableColumn<T>;
  columns: Array<DynamicTableColumn<T>>;
  rows: T[];
}

export interface DynamicTableColumnTypeChangeParams<
  T extends Record<string, unknown>,
> {
  column: DynamicTableColumn<T>;
  type: DynamicTableCellType;
  columns: Array<DynamicTableColumn<T>>;
}

export interface DynamicTableProps<T extends Record<string, unknown>> {
  title?: ReactNode;
  description?: ReactNode;
  headerAction?: ReactNode;
  columns: Array<DynamicTableColumn<T>>;
  data: T[];
  rowKey?: keyof T | ((row: T) => string | number);

  /** Monday.com-style edit controls */
  editable?: boolean;
  allowTitleEdit?: boolean;
  allowDescriptionEdit?: boolean;
  allowHeaderEdit?: boolean;
  enableAddRow?: boolean;
  enableRowDelete?: boolean;
  enableAddColumn?: boolean;
  enableColumnDelete?: boolean;
  enableColumnTypeChange?: boolean;
  addRowLabel?: string;
  addColumnLabel?: string;
  createEmptyRow?: () => T;
  createEmptyColumn?: (
    columns: Array<DynamicTableColumn<T>>,
  ) => DynamicTableColumn<T>;
  defaultNewColumnType?: DynamicTableCellType;

  enableSelection?: boolean;
  selectedRowKeys?: Array<string | number>;
  defaultSelectedRowKeys?: Array<string | number>;
  onSelectionChange?: (
    selectedKeys: Array<string | number>,
    selectedRows: T[],
  ) => void;

  actions?:
    | Array<DynamicTableRowAction<T>>
    | ((row: T) => Array<DynamicTableRowAction<T>>);
  onRowClick?: (row: T) => void;
  emptyState?: DynamicTableEmptyState;
  footer?: ReactNode;
  className?: string;
  tableClassName?: string;
  compact?: boolean;
  striped?: boolean;
  stickyHeader?: boolean;

  /** Update callbacks. Use these to save to parent state/API. */
  onTitleChange?: (
    params: DynamicTableTitleChangeParams,
  ) => void | Promise<void>;
  onDescriptionChange?: (
    params: DynamicTableDescriptionChangeParams,
  ) => void | Promise<void>;
  onCellChange?: (
    params: DynamicTableCellChangeParams<T>,
  ) => void | Promise<void>;
  onHeaderChange?: (
    params: DynamicTableHeaderChangeParams<T>,
  ) => void | Promise<void>;
  onAddRow?: (params: DynamicTableAddRowParams<T>) => void | Promise<void>;
  onDeleteRow?: (
    params: DynamicTableDeleteRowParams<T>,
  ) => void | Promise<void>;
  onAddColumn?: (
    params: DynamicTableAddColumnParams<T>,
  ) => void | Promise<void>;
  onDeleteColumn?: (
    params: DynamicTableDeleteColumnParams<T>,
  ) => void | Promise<void>;
  onColumnTypeChange?: (
    params: DynamicTableColumnTypeChangeParams<T>,
  ) => void | Promise<void>;
  onMediaChange?: (
    params: DynamicTableMediaChangeParams<T>,
  ) => void | Promise<void>;
}

function joinClassNames(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function createId(prefix: string) {
  const randomPart = Math.random().toString(36).slice(2, 9);
  return `${prefix}_${Date.now()}_${randomPart}`;
}

function resolveRowKey<T extends Record<string, unknown>>(
  row: T,
  rowKey: DynamicTableProps<T>["rowKey"],
  index: number,
): string | number {
  if (typeof rowKey === "function") {
    return rowKey(row);
  }

  if (typeof rowKey === "string") {
    const value = row[rowKey];
    if (value !== undefined && value !== null && value !== "") {
      return typeof value === "string" || typeof value === "number"
        ? value
        : String(value);
    }
  }

  const id = row.id;
  if (typeof id === "string" || typeof id === "number") {
    return id;
  }

  return index;
}

function getDefaultCellValue(
  column: DynamicTableColumn<Record<string, unknown>>,
) {
  switch (column.type) {
    case "number":
      return 0;
    case "date":
      return "";
    case "select":
    case "status":
      return column.options?.[0]?.value ?? "";
    case "checkbox":
      return false;
    case "media":
    case "file":
      return [];
    case "text":
    default:
      return "";
  }
}

function getMediaKind(file: File): DynamicTableMediaKind {
  if (file.type.startsWith("image/")) return "image";
  if (file.type.startsWith("video/")) return "video";
  if (
    file.type === "application/pdf" ||
    file.name.toLowerCase().endsWith(".pdf")
  ) {
    return "pdf";
  }
  if (
    file.type.includes("word") ||
    file.type.includes("officedocument") ||
    /\.(doc|docx|rtf|txt|md|xls|xlsx|ppt|pptx)$/i.test(file.name)
  ) {
    return "document";
  }
  return "file";
}

function fileToMediaItem(file: File): DynamicTableMediaItem {
  return {
    id: createId("media"),
    name: file.name,
    url: URL.createObjectURL(file),
    type: file.type || "application/octet-stream",
    kind: getMediaKind(file),
    size: file.size,
    file,
    isLocal: true,
  };
}

function isMediaArray(value: unknown): value is DynamicTableMediaItem[] {
  return Array.isArray(value);
}

function getInputValue(value: unknown) {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }
  return "";
}

function getEditableTextValue(value: ReactNode) {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  return "";
}

const COLUMN_TYPE_OPTIONS: DynamicTableCellType[] = [
  "text",
  "number",
  "date",
  "select",
  "status",
  "checkbox",
  "media",
  "file",
  "email",
  "phone",
  "url",
];

export function DynamicTable<T extends Record<string, unknown>>({
  title,
  description,
  headerAction,
  columns,
  data,
  rowKey,
  editable = false,
  allowTitleEdit = false,
  allowDescriptionEdit = false,
  allowHeaderEdit = false,
  enableAddRow = false,
  enableRowDelete = false,
  enableAddColumn = false,
  enableColumnDelete = false,
  enableColumnTypeChange = false,
  addRowLabel = "Add row",
  addColumnLabel = "Add column",
  createEmptyRow,
  createEmptyColumn,
  defaultNewColumnType = "text",
  enableSelection = false,
  selectedRowKeys,
  defaultSelectedRowKeys = [],
  onSelectionChange,
  actions,
  onRowClick,
  emptyState,
  footer,
  className,
  tableClassName,
  compact = false,
  striped = false,
  stickyHeader = false,
  onTitleChange,
  onDescriptionChange,
  onCellChange,
  onHeaderChange,
  onAddRow,
  onDeleteRow,
  onAddColumn,
  onDeleteColumn,
  onColumnTypeChange,
  onMediaChange,
}: DynamicTableProps<T>) {
  const [tableRows, setTableRows] = useState<T[]>(data);
  const [tableColumns, setTableColumns] =
    useState<Array<DynamicTableColumn<T>>>(columns);
  const [localTitle, setLocalTitle] = useState(getEditableTextValue(title));
  const [localDescription, setLocalDescription] = useState(
    getEditableTextValue(description),
  );
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [editingHeaderKey, setEditingHeaderKey] = useState<string | null>(null);

  const isSelectionControlled = selectedRowKeys !== undefined;
  const [internalSelectedKeys, setInternalSelectedKeys] = useState<
    Array<string | number>
  >(defaultSelectedRowKeys);

  useEffect(() => {
    setTableRows(data);
  }, [data]);

  useEffect(() => {
    setTableColumns(columns);
  }, [columns]);

  useEffect(() => {
    setLocalTitle(getEditableTextValue(title));
  }, [title]);

  useEffect(() => {
    setLocalDescription(getEditableTextValue(description));
  }, [description]);

  const selectedKeys = isSelectionControlled
    ? selectedRowKeys
    : internalSelectedKeys;
  const selectedKeySet = useMemo(() => new Set(selectedKeys), [selectedKeys]);

  const allVisibleKeys = useMemo(
    () => tableRows.map((row, index) => resolveRowKey(row, rowKey, index)),
    [tableRows, rowKey],
  );

  const allSelected =
    allVisibleKeys.length > 0 &&
    allVisibleKeys.every((key) => selectedKeySet.has(key));
  const someSelected = allVisibleKeys.some((key) => selectedKeySet.has(key));

  const paddingY = compact ? "py-2.5" : "py-3.5";

  const updateSelection = (nextKeys: Array<string | number>) => {
    if (!isSelectionControlled) {
      setInternalSelectedKeys(nextKeys);
    }

    const nextSelectedRows = tableRows.filter((row, index) =>
      nextKeys.includes(resolveRowKey(row, rowKey, index)),
    );
    onSelectionChange?.(nextKeys, nextSelectedRows);
  };

  const toggleRow = (row: T, index: number) => {
    const key = resolveRowKey(row, rowKey, index);
    const nextKeys = selectedKeySet.has(key)
      ? selectedKeys.filter((item) => item !== key)
      : [...selectedKeys, key];
    updateSelection(nextKeys);
  };

  const toggleAll = () => {
    updateSelection(allSelected ? [] : allVisibleKeys);
  };

  const commitTitleChange = (nextTitle: string) => {
    const trimmedTitle = nextTitle.trim();
    setIsEditingTitle(false);

    if (trimmedTitle === localTitle) return;

    setLocalTitle(trimmedTitle);
    void onTitleChange?.({ title: trimmedTitle });
  };

  const commitDescriptionChange = (nextDescription: string) => {
    const trimmedDescription = nextDescription.trim();
    setIsEditingDescription(false);

    if (trimmedDescription === localDescription) return;

    setLocalDescription(trimmedDescription);
    void onDescriptionChange?.({ description: trimmedDescription });
  };

  const commitCellChange = (
    row: T,
    rowIndex: number,
    column: DynamicTableColumn<T>,
    value: unknown,
  ) => {
    if (!column.dataIndex) return;

    const nextRow = {
      ...row,
      [column.dataIndex]: value,
    } as T;

    const nextRows = tableRows.map((item, index) =>
      index === rowIndex ? nextRow : item,
    );

    setTableRows(nextRows);

    void onCellChange?.({
      row: nextRow,
      rowIndex,
      column,
      value,
      rows: nextRows,
    });
  };

  const commitHeaderChange = (
    column: DynamicTableColumn<T>,
    nextTitle: string,
  ) => {
    const title = nextTitle.trim();
    setEditingHeaderKey(null);
    if (!title || title === column.title) return;

    const nextColumn = { ...column, title };
    const nextColumns = tableColumns.map((item) =>
      item.key === column.key ? nextColumn : item,
    );

    setTableColumns(nextColumns);

    void onHeaderChange?.({
      column: nextColumn,
      title,
      columns: nextColumns,
    });
  };

  const handleAddRow = () => {
    const row = createEmptyRow
      ? createEmptyRow()
      : (tableColumns.reduce(
          (draftRow, column) => {
            if (column.dataIndex) {
              draftRow[column.dataIndex as string] = getDefaultCellValue(
                column as DynamicTableColumn<Record<string, unknown>>,
              );
            }
            return draftRow;
          },
          { id: createId("row") } as Record<string, unknown>,
        ) as T);

    const nextRows = [...tableRows, row];
    setTableRows(nextRows);

    void onAddRow?.({
      row,
      rowIndex: nextRows.length - 1,
      rows: nextRows,
    });
  };

  const handleDeleteRow = (row: T, rowIndex: number) => {
    const rowKeyValue = resolveRowKey(row, rowKey, rowIndex);
    const nextRows = tableRows.filter((_, index) => index !== rowIndex);
    setTableRows(nextRows);
    updateSelection(selectedKeys.filter((key) => key !== rowKeyValue));

    void onDeleteRow?.({
      row,
      rowIndex,
      rows: nextRows,
    });
  };

  const handleAddColumn = () => {
    const generatedKey = createId("column");
    const column = createEmptyColumn
      ? createEmptyColumn(tableColumns)
      : ({
          key: generatedKey,
          title: "New column",
          dataIndex: generatedKey as keyof T,
          type: defaultNewColumnType,
          editable: true,
          headerEditable: true,
          width: "180px",
        } satisfies DynamicTableColumn<T>);

    const nextColumns = [...tableColumns, column];
    const nextRows = tableRows.map((row) => {
      if (!column.dataIndex) return row;
      return {
        ...row,
        [column.dataIndex]: getDefaultCellValue(
          column as DynamicTableColumn<Record<string, unknown>>,
        ),
      } as T;
    });

    setTableColumns(nextColumns);
    setTableRows(nextRows);

    void onAddColumn?.({
      column,
      columns: nextColumns,
      rows: nextRows,
    });
  };

  const handleDeleteColumn = (column: DynamicTableColumn<T>) => {
    const nextColumns = tableColumns.filter((item) => item.key !== column.key);
    const nextRows = tableRows.map((row) => {
      if (!column.dataIndex) return row;

      const draftRow = { ...row } as Record<string, unknown>;
      delete draftRow[column.dataIndex as string];
      return draftRow as T;
    });

    setTableColumns(nextColumns);
    setTableRows(nextRows);

    void onDeleteColumn?.({
      column,
      columns: nextColumns,
      rows: nextRows,
    });
  };

  const handleColumnTypeChange = (
    column: DynamicTableColumn<T>,
    type: DynamicTableCellType,
  ) => {
    const nextColumn = { ...column, type };
    const nextColumns = tableColumns.map((item) =>
      item.key === column.key ? nextColumn : item,
    );

    setTableColumns(nextColumns);

    void onColumnTypeChange?.({
      column: nextColumn,
      type,
      columns: nextColumns,
    });
  };

  const handleMediaAdd = (
    event: ChangeEvent<HTMLInputElement>,
    row: T,
    rowIndex: number,
    column: DynamicTableColumn<T>,
  ) => {
    if (!column.dataIndex) return;

    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;

    const currentValue = row[column.dataIndex];
    const currentMedia = isMediaArray(currentValue) ? currentValue : [];
    const addedMedia = files.map(fileToMediaItem);
    const nextMedia =
      column.multiple === false
        ? addedMedia.slice(0, 1)
        : [...currentMedia, ...addedMedia];

    const nextRow = { ...row, [column.dataIndex]: nextMedia } as T;
    const nextRows = tableRows.map((item, index) =>
      index === rowIndex ? nextRow : item,
    );

    setTableRows(nextRows);

    void onCellChange?.({
      row: nextRow,
      rowIndex,
      column,
      value: nextMedia,
      rows: nextRows,
    });

    void onMediaChange?.({
      row: nextRow,
      rowIndex,
      column,
      media: nextMedia,
      rows: nextRows,
    });

    event.target.value = "";
  };

  const handleMediaRemove = (
    row: T,
    rowIndex: number,
    column: DynamicTableColumn<T>,
    mediaId: string,
  ) => {
    if (!column.dataIndex) return;

    const currentValue = row[column.dataIndex];
    const currentMedia = isMediaArray(currentValue) ? currentValue : [];
    const nextMedia = currentMedia.filter((item) => item.id !== mediaId);

    const nextRow = { ...row, [column.dataIndex]: nextMedia } as T;
    const nextRows = tableRows.map((item, index) =>
      index === rowIndex ? nextRow : item,
    );

    setTableRows(nextRows);

    void onCellChange?.({
      row: nextRow,
      rowIndex,
      column,
      value: nextMedia,
      rows: nextRows,
    });

    void onMediaChange?.({
      row: nextRow,
      rowIndex,
      column,
      media: nextMedia,
      rows: nextRows,
    });
  };

  const renderHeaderCell = (column: DynamicTableColumn<T>) => {
    const canEditHeader = allowHeaderEdit && column.headerEditable !== false;
    const canDeleteColumn = enableColumnDelete && tableColumns.length > 1;
    const canChangeColumnType = enableColumnTypeChange && column.dataIndex;

    const headerTitle =
      canEditHeader && editingHeaderKey === column.key ? (
        <input
          autoFocus
          defaultValue={column.title}
          onClick={(event) => event.stopPropagation()}
          onBlur={(event) => commitHeaderChange(column, event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              commitHeaderChange(column, event.currentTarget.value);
            }
            if (event.key === "Escape") {
              setEditingHeaderKey(null);
            }
          }}
          className="w-full rounded-md border border-sky-300 bg-white px-2 py-1 text-xs font-semibold normal-case text-slate-900 outline-none"
        />
      ) : (
        <button
          type="button"
          disabled={!canEditHeader}
          onDoubleClick={() => setEditingHeaderKey(column.key)}
          className={joinClassNames(
            "block w-full truncate text-inherit",
            canEditHeader &&
              "cursor-text rounded-md px-1 py-0.5 hover:bg-slate-100",
          )}
          title={canEditHeader ? "Double click to edit header" : column.title}
        >
          {column.title}
        </button>
      );

    return (
      <div className="group/header flex min-w-0 items-center gap-1.5">
        <div className="min-w-0 flex-1">{headerTitle}</div>

        {canChangeColumnType && (
          <select
            aria-label={`Change ${column.title} column type`}
            value={column.type ?? "text"}
            onClick={(event) => event.stopPropagation()}
            onChange={(event) =>
              handleColumnTypeChange(
                column,
                event.target.value as DynamicTableCellType,
              )
            }
            className="hidden max-w-24 rounded-md border border-slate-200 bg-white px-1.5 py-1 text-[10px] font-medium normal-case text-slate-500 outline-none transition-colors hover:border-sky-300 focus:border-sky-400 group-hover/header:block"
          >
            {COLUMN_TYPE_OPTIONS.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        )}

        {canDeleteColumn && (
          <button
            type="button"
            aria-label={`Delete ${column.title} column`}
            onClick={(event) => {
              event.stopPropagation();
              handleDeleteColumn(column);
            }}
            className="hidden h-6 w-6 items-center justify-center rounded-md text-sm font-semibold normal-case text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 group-hover/header:inline-flex"
            title="Delete column"
          >
            ×
          </button>
        )}
      </div>
    );
  };

  const renderMediaCell = (
    row: T,
    rowIndex: number,
    column: DynamicTableColumn<T>,
    value: unknown,
  ) => {
    const mediaItems = isMediaArray(value) ? value : [];

    return (
      <div className="space-y-2" onClick={(event) => event.stopPropagation()}>
        {mediaItems.length > 0 && (
          <div className="flex max-w-[260px] flex-wrap gap-2">
            {mediaItems.map((item) => (
              <div
                key={item.id}
                className="group relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                title={item.name}
              >
                {item.kind === "image" && (
                  <img
                    src={item.url}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                )}

                {item.kind === "video" && (
                  <video
                    src={item.url}
                    className="h-full w-full object-cover"
                    muted
                    controls
                  />
                )}

                {item.kind !== "image" && item.kind !== "video" && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="line-clamp-2 px-1 text-center text-[10px] font-medium text-slate-600"
                  >
                    {item.kind.toUpperCase()}
                  </a>
                )}

                {editable && column.editable !== false && (
                  <button
                    type="button"
                    onClick={() =>
                      handleMediaRemove(row, rowIndex, column, item.id)
                    }
                    className="absolute right-1 top-1 hidden h-5 w-5 items-center justify-center rounded-full bg-slate-900/80 text-xs text-white group-hover:flex"
                    aria-label={`Remove ${item.name}`}
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {editable && column.editable !== false && (
          <label className="inline-flex cursor-pointer items-center rounded-lg border border-dashed border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700">
            + Media
            <input
              type="file"
              accept={
                column.accept ??
                "image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
              }
              multiple={column.multiple ?? true}
              onChange={(event) => handleMediaAdd(event, row, rowIndex, column)}
              className="hidden"
            />
          </label>
        )}
      </div>
    );
  };

  const renderCell = (
    row: T,
    rowIndex: number,
    column: DynamicTableColumn<T>,
  ) => {
    const rawValue = column.dataIndex ? row[column.dataIndex] : undefined;
    const isCellEditable =
      editable && column.editable !== false && Boolean(column.dataIndex);

    if (column.type === "media" || column.type === "file") {
      return renderMediaCell(row, rowIndex, column, rawValue);
    }

    if (!isCellEditable) {
      return column.render
        ? column.render(rawValue, row, rowIndex)
        : (rawValue as ReactNode);
    }

    switch (column.type) {
      case "number":
        return (
          <input
            type="number"
            value={getInputValue(rawValue)}
            placeholder={column.placeholder}
            onClick={(event) => event.stopPropagation()}
            onChange={(event) => {
              const nextValue =
                event.target.value === "" ? "" : Number(event.target.value);
              commitCellChange(row, rowIndex, column, nextValue);
            }}
            className="w-full rounded-lg border border-transparent bg-transparent px-2 py-1 outline-none transition-colors hover:border-slate-200 focus:border-sky-400 focus:bg-white"
          />
        );

      case "select":
      case "status": {
        const selectedOption = column.options?.find(
          (option) => String(option.value) === String(rawValue),
        );

        return (
          <div
            className="flex items-center gap-2"
            onClick={(event) => event.stopPropagation()}
          >
            {selectedOption?.color && (
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: selectedOption.color }}
                aria-hidden="true"
              />
            )}
            <select
              value={getInputValue(rawValue)}
              onChange={(event) =>
                commitCellChange(row, rowIndex, column, event.target.value)
              }
              className="w-full rounded-lg border border-transparent bg-transparent px-2 py-1 outline-none transition-colors hover:border-slate-200 focus:border-sky-400 focus:bg-white"
            >
              <option value="">Select</option>
              {column.options?.map((option) => (
                <option key={String(option.value)} value={String(option.value)}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        );
      }

      case "date":
        return (
          <input
            type="date"
            value={getInputValue(rawValue)}
            onClick={(event) => event.stopPropagation()}
            onChange={(event) =>
              commitCellChange(row, rowIndex, column, event.target.value)
            }
            className="w-full rounded-lg border border-transparent bg-transparent px-2 py-1 outline-none transition-colors hover:border-slate-200 focus:border-sky-400 focus:bg-white"
          />
        );

      case "checkbox":
        return (
          <input
            type="checkbox"
            checked={Boolean(rawValue)}
            onClick={(event) => event.stopPropagation()}
            onChange={(event) =>
              commitCellChange(row, rowIndex, column, event.target.checked)
            }
            className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
          />
        );

      case "email":
      case "phone":
      case "url": {
        const inputType =
          column.type === "email"
            ? "email"
            : column.type === "url"
              ? "url"
              : "tel";

        return (
          <input
            type={inputType}
            value={getInputValue(rawValue)}
            placeholder={column.placeholder}
            onClick={(event) => event.stopPropagation()}
            onChange={(event) =>
              commitCellChange(row, rowIndex, column, event.target.value)
            }
            className="w-full rounded-lg border border-transparent bg-transparent px-2 py-1 outline-none transition-colors hover:border-slate-200 focus:border-sky-400 focus:bg-white"
          />
        );
      }

      case "text":
      default:
        return (
          <input
            type="text"
            value={getInputValue(rawValue)}
            placeholder={column.placeholder}
            onClick={(event) => event.stopPropagation()}
            onChange={(event) =>
              commitCellChange(row, rowIndex, column, event.target.value)
            }
            className="w-full rounded-lg border border-transparent bg-transparent px-2 py-1 outline-none transition-colors hover:border-slate-200 focus:border-sky-400 focus:bg-white"
          />
        );
    }
  };

  const renderTopRightAction = () => {
    if (!headerAction && !enableAddRow && !enableAddColumn) return null;

    return (
      <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
        {headerAction}
        {enableAddColumn && (
          <button
            type="button"
            onClick={handleAddColumn}
            className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700"
          >
            + {addColumnLabel}
          </button>
        )}
        {enableAddRow && (
          <button
            type="button"
            onClick={handleAddRow}
            className="inline-flex items-center rounded-xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-700"
          >
            + {addRowLabel}
          </button>
        )}
      </div>
    );
  };

  const renderEditableBoardInfo = () => {
    const hasTitle = Boolean(localTitle || title);
    const hasDescription = Boolean(localDescription || description);

    if (!hasTitle && !hasDescription) return null;

    return (
      <div className="min-w-0 flex-1 space-y-1">
        {hasTitle &&
          (allowTitleEdit && isEditingTitle ? (
            <input
              autoFocus
              defaultValue={localTitle}
              placeholder="Table title"
              onBlur={(event) => commitTitleChange(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  commitTitleChange(event.currentTarget.value);
                }
                if (event.key === "Escape") {
                  setIsEditingTitle(false);
                }
              }}
              className="w-full max-w-xl rounded-lg border border-sky-300 bg-white px-2 py-1 text-base font-semibold text-slate-900 outline-none"
            />
          ) : (
            <button
              type="button"
              disabled={!allowTitleEdit}
              onDoubleClick={() => allowTitleEdit && setIsEditingTitle(true)}
              className={joinClassNames(
                "group/title block max-w-xl truncate rounded-lg text-left text-base font-semibold text-slate-900",
                allowTitleEdit &&
                  "cursor-text px-2 py-1 -ml-2 hover:bg-slate-50",
              )}
              title={
                allowTitleEdit ? "Double click to edit table title" : undefined
              }
            >
              <span>{localTitle || title}</span>
              {allowTitleEdit && (
                <span className="ml-2 hidden text-xs font-medium text-slate-400 group-hover/title:inline">
                  Edit
                </span>
              )}
            </button>
          ))}

        {hasDescription &&
          (allowDescriptionEdit && isEditingDescription ? (
            <textarea
              autoFocus
              defaultValue={localDescription}
              placeholder="Table description"
              rows={2}
              onBlur={(event) => commitDescriptionChange(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  commitDescriptionChange(event.currentTarget.value);
                }
                if (event.key === "Escape") {
                  setIsEditingDescription(false);
                }
              }}
              className="w-full max-w-2xl resize-none rounded-lg border border-sky-300 bg-white px-2 py-1 text-sm text-slate-600 outline-none"
            />
          ) : (
            <button
              type="button"
              disabled={!allowDescriptionEdit}
              onDoubleClick={() =>
                allowDescriptionEdit && setIsEditingDescription(true)
              }
              className={joinClassNames(
                "group/description block max-w-2xl rounded-lg text-left text-sm text-slate-500",
                allowDescriptionEdit &&
                  "cursor-text px-2 py-1 -ml-2 hover:bg-slate-50",
              )}
              title={
                allowDescriptionEdit
                  ? "Double click to edit table description"
                  : undefined
              }
            >
              <span>{localDescription || description}</span>
              {allowDescriptionEdit && (
                <span className="ml-2 hidden text-xs font-medium text-slate-400 group-hover/description:inline">
                  Edit
                </span>
              )}
            </button>
          ))}
      </div>
    );
  };

  return (
    <div
      className={joinClassNames(
        "overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm",
        className,
      )}
    >
      {(title ||
        description ||
        headerAction ||
        enableAddRow ||
        enableAddColumn) && (
        <div className="flex flex-col gap-3 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-6">
          {renderEditableBoardInfo()}
          {renderTopRightAction()}
        </div>
      )}

      {tableRows.length === 0 ? (
        <div className="flex min-h-60 flex-col items-center justify-center px-6 py-10 text-center">
          <p className="text-base font-semibold text-slate-900">
            {emptyState?.title ?? "No records found"}
          </p>
          {emptyState?.description && (
            <p className="mt-2 max-w-md text-sm text-slate-500">
              {emptyState.description}
            </p>
          )}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {emptyState?.action}
            {enableAddRow && (
              <button
                type="button"
                onClick={handleAddRow}
                className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
              >
                + {addRowLabel}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table
            className={joinClassNames(
              "min-w-full border-collapse text-left",
              tableClassName,
            )}
          >
            <thead
              className={joinClassNames(
                "bg-slate-50 text-xs uppercase tracking-wide text-slate-500",
                stickyHeader && "sticky top-0 z-10",
              )}
            >
              <tr>
                {enableSelection && (
                  <th className="w-12 border-b border-slate-200 px-3 py-3 text-center">
                    <input
                      type="checkbox"
                      aria-label="Select all rows"
                      checked={allSelected}
                      ref={(input) => {
                        if (input)
                          input.indeterminate = !allSelected && someSelected;
                      }}
                      onChange={toggleAll}
                      className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                    />
                  </th>
                )}

                {tableColumns.map((column) => (
                  <th
                    key={column.key}
                    scope="col"
                    style={column.width ? { width: column.width } : undefined}
                    className={joinClassNames(
                      "border-b border-slate-200 px-4 font-medium",
                      paddingY,
                      column.align === "center" && "text-center",
                      column.align === "right" && "text-right",
                      column.align !== "center" &&
                        column.align !== "right" &&
                        "text-left",
                      column.headerClassName,
                    )}
                  >
                    {renderHeaderCell(column)}
                  </th>
                ))}

                {(actions || enableRowDelete) && (
                  <th
                    className={joinClassNames(
                      "border-b border-slate-200 px-4 font-medium",
                      paddingY,
                      "text-right",
                    )}
                  >
                    Actions
                  </th>
                )}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
              {tableRows.map((row, rowIndex) => {
                const rowKeyValue = resolveRowKey(row, rowKey, rowIndex);
                const rowActions =
                  typeof actions === "function"
                    ? actions(row)
                    : (actions ?? []);
                const isSelected = selectedKeySet.has(rowKeyValue);

                return (
                  <tr
                    key={rowKeyValue}
                    className={joinClassNames(
                      striped && rowIndex % 2 === 1 && "bg-slate-50/40",
                      onRowClick && "cursor-pointer hover:bg-slate-50",
                      isSelected && "bg-sky-50/60",
                    )}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                  >
                    {enableSelection && (
                      <td
                        className={joinClassNames(
                          "border-b border-slate-200 px-3 text-center",
                          paddingY,
                        )}
                      >
                        <input
                          type="checkbox"
                          aria-label={`Select row ${rowIndex + 1}`}
                          checked={isSelected}
                          onChange={() => toggleRow(row, rowIndex)}
                          onClick={(event) => event.stopPropagation()}
                          className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                        />
                      </td>
                    )}

                    {tableColumns.map((column) => (
                      <td
                        key={column.key}
                        className={joinClassNames(
                          "border-b border-slate-200 px-4 align-middle",
                          paddingY,
                          column.align === "center" && "text-center",
                          column.align === "right" && "text-right",
                          column.align !== "center" &&
                            column.align !== "right" &&
                            "text-left",
                          column.className,
                        )}
                      >
                        {renderCell(row, rowIndex, column)}
                      </td>
                    ))}

                    {(actions || enableRowDelete) && (
                      <td
                        className={joinClassNames(
                          "border-b border-slate-200 px-4",
                          paddingY,
                          "text-right",
                        )}
                      >
                        <div className="flex items-center justify-end gap-2">
                          {rowActions.map((action) => {
                            const disabled = action.disabled?.(row) ?? false;
                            const Icon = action.icon;
                            return (
                              <button
                                key={action.label}
                                type="button"
                                disabled={disabled}
                                onClick={(event) => {
                                  event.stopPropagation();
                                  action.onClick(row);
                                }}
                                className={joinClassNames(
                                  "inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap",
                                  action.className,
                                )}
                              >
                                {Icon && <Icon size={14} />}
                                <span>{action.label}</span>
                              </button>
                            );
                          })}

                          {enableRowDelete && (
                            <button
                              type="button"
                              onClick={(event) => {
                                event.stopPropagation();
                                handleDeleteRow(row, rowIndex);
                              }}
                              className="flex items-center rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 transition-colors hover:border-red-300 hover:bg-red-50 whitespace-nowrap"
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {footer && (
        <div className="border-t border-slate-200 px-4 py-3 sm:px-6">
          {footer}
        </div>
      )}
    </div>
  );
}

export default DynamicTable;
