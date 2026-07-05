"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import {
  Input,
  Select,
  Button,
  DatePicker,
  Modal,
  message,
} from "antd";
import {
  SearchOutlined,
  FolderOutlined,
  FolderOpenOutlined,
  CheckCircleFilled,
  PlusOutlined,
  ReloadOutlined,
  FileImageOutlined,
  VideoCameraOutlined,
  AudioOutlined,
  FileTextOutlined,
  FileOutlined,
  PlayCircleOutlined,
  FolderAddOutlined,
} from "@ant-design/icons";
import type { Dayjs } from "dayjs";
import type { MediaItem, MediaFileType, MediaFolder } from "./media-library.types";
import { DEMO_MEDIA } from "./media-library.constants";

const { RangePicker } = DatePicker;

function getFileTypeIcon(fileType: MediaItem["fileType"]) {
  switch (fileType) {
    case "image":
      return <FileImageOutlined />;
    case "video":
      return <VideoCameraOutlined />;
    case "audio":
      return <AudioOutlined />;
    case "document":
      return <FileTextOutlined />;
    default:
      return <FileOutlined />;
  }
}

export interface MediaPickerItem {
  id: string;
  name: string;
  url: string;
  type: string;
  kind: "image" | "video" | "pdf" | "document" | "file";
  size?: number;
}

interface MediaPickerModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (items: MediaPickerItem[]) => void;
  multiple?: boolean;
  accept?: string;
}

const PAGE_SIZE_OPTIONS = [
  { label: "12 / page", value: 12 },
  { label: "24 / page", value: 24 },
  { label: "48 / page", value: 48 },
];

const FILE_TYPE_FILTER_OPTIONS = [
  { label: "Image", value: "image" },
  { label: "Video", value: "video" },
  { label: "Audio", value: "audio" },
  { label: "Document", value: "document" },
];

const DEFAULT_FOLDERS: MediaFolder[] = [
  { id: "all", name: "All", itemCount: 184, createdAt: "2024-01-01" },
  { id: "category", name: "category", itemCount: 32, createdAt: "2024-01-15" },
  { id: "og-image", name: "OG image", itemCount: 18, createdAt: "2024-02-01" },
  { id: "global-resources", name: "Global Resources", itemCount: 45, createdAt: "2024-02-10" },
  { id: "blog-image", name: "Blog Image", itemCount: 56, createdAt: "2024-03-01" },
];

export default function MediaPickerModal({
  open,
  onClose,
  onSelect,
  multiple = true,
  accept,
}: MediaPickerModalProps) {
  const [search, setSearch] = useState("");
  const [fileType, setFileType] = useState<MediaFileType | "image" | "all">("all");
  const [selectedFolder, setSelectedFolder] = useState("all");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);
  const [dateRange, setDateRange] = useState<[Dayjs | null, Dayjs | null]>([null, null]);
  const [folders, setFolders] = useState<MediaFolder[]>(DEFAULT_FOLDERS);
  const [createFolderVisible, setCreateFolderVisible] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredMedia = useMemo(() => {
    let result = [...DEMO_MEDIA];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.tags?.some((t) => t.toLowerCase().includes(q)),
      );
    }

    if (fileType !== "all") {
      result = result.filter((item) => item.fileType === fileType);
    }

    if (selectedFolder !== "all") {
      result = result.filter((item) => item.folder === selectedFolder);
    }

    if (dateRange[0] && dateRange[1]) {
      const start = dateRange[0].startOf("day").toDate().getTime();
      const end = dateRange[1].endOf("day").toDate().getTime();
      result = result.filter((item) => {
        const itemDate = new Date(item.uploadedAt).getTime();
        return itemDate >= start && itemDate <= end;
      });
    }

    return result;
  }, [search, fileType, selectedFolder, dateRange]);

  const totalPages = Math.ceil(filteredMedia.length / pageSize);
  const paginatedMedia = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredMedia.slice(start, start + pageSize);
  }, [filteredMedia, currentPage, pageSize]);

  const currentFolderName = useMemo(() => {
    if (selectedFolder === "all") return null;
    const folder = folders.find((f) => f.id === selectedFolder);
    return folder?.name ?? null;
  }, [selectedFolder, folders]);

  const groupedMedia = useMemo(() => {
    if (!currentFolderName) {
      const groups: Record<string, MediaItem[]> = {};
      for (const item of paginatedMedia) {
        const folder = folders.find((f) => f.id === item.folder);
        const label = folder?.name ?? "Uncategorized";
        if (!groups[label]) groups[label] = [];
        groups[label].push(item);
      }
      return groups;
    }
    return { [currentFolderName]: paginatedMedia };
  }, [paginatedMedia, currentFolderName, folders]);

  const toggleSelect = useCallback(
    (id: string) => {
      setSelectedIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          if (!multiple) next.clear();
          next.add(id);
        }
        return next;
      });
    },
    [multiple],
  );

  const handleConfirm = useCallback(() => {
    const items: MediaPickerItem[] = DEMO_MEDIA.filter((item) =>
      selectedIds.has(item.id),
    ).map((item) => ({
      id: item.id,
      name: item.name,
      url: item.url,
      type: item.type,
      kind:
        item.fileType === "audio"
          ? "file"
          : item.fileType === "document"
            ? "document"
            : item.fileType,
      size: item.size,
    }));
    onSelect(items);
    setSelectedIds(new Set());
    onClose();
  }, [selectedIds, onSelect, onClose]);

  const handleUploadNew = useCallback(
    (files: FileList) => {
      if (files.length === 0) return;

      const newItems: MediaPickerItem[] = Array.from(files).map((file) => {
        let kind: MediaPickerItem["kind"] = "file";
        if (file.type.startsWith("image/")) kind = "image";
        else if (file.type.startsWith("video/")) kind = "video";
        else if (file.type === "application/pdf") kind = "pdf";
        else if (
          file.type.includes("word") ||
          file.type.includes("officedocument")
        )
          kind = "document";

        return {
          id: `upload-${Date.now()}-${Math.random().toString(36).slice(2)}`,
          name: file.name,
          url: URL.createObjectURL(file),
          type: file.type || "application/octet-stream",
          kind,
          size: file.size,
        };
      });

      onSelect(newItems);
      setSelectedIds(new Set());
      onClose();
    },
    [onSelect, onClose],
  );

  const handleCreateFolder = useCallback(() => {
    if (!newFolderName.trim()) {
      message.warning("Please enter a folder name");
      return;
    }

    const slug = newFolderName
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");

    if (folders.some((f) => f.id === slug)) {
      message.warning("A folder with this name already exists");
      return;
    }

    const newFolder: MediaFolder = {
      id: slug,
      name: newFolderName.trim(),
      itemCount: 0,
      createdAt: new Date().toISOString(),
    };

    setFolders((prev) => [...prev, newFolder]);
    setNewFolderName("");
    setCreateFolderVisible(false);
    message.success(`Folder "${newFolderName.trim()}" created`);
  }, [newFolderName, folders]);

  const handleReset = useCallback(() => {
    setSearch("");
    setFileType("all");
    setDateRange([null, null]);
    setCurrentPage(1);
  }, []);

  const handleClose = () => {
    setSelectedIds(new Set());
    setCurrentPage(1);
    onClose();
  };

  const renderPageNumbers = () => {
    const pages: (number | "...")[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 4) pages.push("...");
      for (
        let i = Math.max(2, currentPage - 1);
        i <= Math.min(totalPages - 1, currentPage + 1);
        i++
      ) {
        pages.push(i);
      }
      if (currentPage < totalPages - 3) pages.push("...");
      pages.push(totalPages);
    }

    return pages.map((page, idx) =>
      page === "..." ? (
        <span key={`ellipsis-${idx}`} className="px-1.5 text-gray-400">
          ...
        </span>
      ) : (
        <button
          key={page}
          type="button"
          onClick={() => setCurrentPage(page)}
          className={`flex h-8 min-w-[32px] items-center justify-center rounded border px-2 text-sm transition-colors ${
            currentPage === page
              ? "border-[#0073ea] bg-[#0073ea] text-white"
              : "border-gray-300 bg-white text-gray-700 hover:border-[#0073ea] hover:text-[#0073ea]"
          }`}
        >
          {page}
        </button>
      ),
    );
  };

  const allFolder = folders.find((f) => f.id === "all");
  const subFolders = folders.filter((f) => f.id !== "all");

  return (
    <>
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center ${open ? "" : "hidden"}`}
      >
        <div className="absolute inset-0 bg-black/40" onClick={handleClose} />
        <div className="relative flex h-[92vh] w-[96vw] max-w-[1600px] flex-col rounded-lg bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
            <h2 className="text-lg font-semibold text-gray-900">Media Library</h2>
            <button
              type="button"
              onClick={handleClose}
              className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            >
              ✕
            </button>
          </div>

          <div className="flex flex-1 overflow-hidden">
            <div className="flex w-[220px] flex-shrink-0 flex-col border-r border-gray-200 bg-gray-50">
              <div className="p-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept={accept ?? "image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"}
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files) handleUploadNew(e.target.files);
                    e.target.value = "";
                  }}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[#0073ea] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0060c6]"
                >
                  Add Files
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-2 pb-3">
                {allFolder && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedFolder(allFolder.id);
                      setCurrentPage(1);
                    }}
                    className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors ${
                      selectedFolder === allFolder.id
                        ? "bg-[#0073ea] text-white"
                        : "text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {selectedFolder === allFolder.id ? (
                      <FolderOpenOutlined />
                    ) : (
                      <FolderOutlined />
                    )}
                    <span className="truncate">{allFolder.name}</span>
                  </button>
                )}

                <div className="my-1 border-t border-gray-200" />

                {subFolders.map((folder) => (
                  <button
                    key={folder.id}
                    type="button"
                    onClick={() => {
                      setSelectedFolder(folder.id);
                      setCurrentPage(1);
                    }}
                    className={`flex w-full items-center gap-2 rounded-md px-3 py-2 pl-6 text-left text-sm transition-colors ${
                      selectedFolder === folder.id
                        ? "bg-[#0073ea] text-white"
                        : "text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {selectedFolder === folder.id ? (
                      <FolderOpenOutlined />
                    ) : (
                      <FolderOutlined />
                    )}
                    <span className="truncate">{folder.name}</span>
                  </button>
                ))}

                <div className="mt-2 px-2">
                  <button
                    type="button"
                    onClick={() => setCreateFolderVisible(true)}
                    className="flex w-full items-center gap-2 rounded-md border border-dashed border-gray-300 px-3 py-2 text-left text-sm text-gray-500 transition-colors hover:border-[#0073ea] hover:text-[#0073ea]"
                  >
                    <FolderAddOutlined />
                    <span>New Folder</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col overflow-hidden">
              <div className="flex flex-wrap items-center gap-3 border-b border-gray-200 px-6 py-3">
                <Input
                  placeholder="Search by Name"
                  prefix={<SearchOutlined className="text-gray-400" />}
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="max-w-[220px]"
                  allowClear
                />
                <Select
                  value={fileType}
                  onChange={(v) => {
                    setFileType(v);
                    setCurrentPage(1);
                  }}
                  options={FILE_TYPE_FILTER_OPTIONS}
                  className="w-[120px]"
                />
                <RangePicker
                  value={dateRange as [Dayjs | null, Dayjs | null]}
                  onChange={(dates) => {
                    setDateRange(dates as [Dayjs | null, Dayjs | null]);
                    setCurrentPage(1);
                  }}
                  placeholder={["Start date", "End date"]}
                  className="w-[260px]"
                  allowClear
                />
                <Button
                  icon={<ReloadOutlined />}
                  onClick={handleReset}
                >
                  Reset
                </Button>
                <div className="flex-1" />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-1.5 rounded-md bg-[#0073ea] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0060c6]"
                >
                  <PlusOutlined />
                  Add New
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {filteredMedia.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <FileOutlined className="mb-3 text-5xl text-gray-300" />
                    <p className="text-base font-medium text-gray-900">
                      No media found
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Try a different search or upload new files
                    </p>
                  </div>
                ) : (
                  Object.entries(groupedMedia).map(([label, items]) => (
                    <div key={label} className="mb-6">
                      <p className="mb-3 text-sm font-medium text-gray-700">
                        {label}
                      </p>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                        {items.map((item) => {
                          const isSelected = selectedIds.has(item.id);
                          const isMedia =
                            item.fileType === "image" || item.fileType === "video";

                          return (
                            <div
                              key={item.id}
                              onClick={() => toggleSelect(item.id)}
                              className={`group relative cursor-pointer overflow-hidden rounded-lg border-2 transition-all ${
                                isSelected
                                  ? "border-[#0073ea] ring-2 ring-[#0073ea]/20"
                                  : "border-gray-200 hover:border-gray-300 hover:shadow-sm"
                              }`}
                            >
                              <div className="absolute left-2 top-2 z-10">
                                <div
                                  className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-colors ${
                                    isSelected
                                      ? "border-[#0073ea] bg-[#0073ea]"
                                      : "border-gray-300 bg-white/80 group-hover:border-[#0073ea]"
                                  }`}
                                >
                                  {isSelected && (
                                    <CheckCircleFilled className="text-xs text-white" />
                                  )}
                                </div>
                              </div>

                              <div className="aspect-square bg-gray-100">
                                {isMedia && item.thumbnailUrl ? (
                                  <img
                                    src={item.thumbnailUrl}
                                    alt={item.name}
                                    className="h-full w-full object-cover"
                                  />
                                ) : (
                                  <div className="flex h-full w-full items-center justify-center text-3xl text-gray-300">
                                    {getFileTypeIcon(item.fileType)}
                                  </div>
                                )}

                                {item.fileType === "video" && (
                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <PlayCircleOutlined className="text-2xl text-white drop-shadow-lg" />
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="flex items-center justify-between border-t border-gray-200 px-6 py-3">
                <span className="whitespace-nowrap text-sm text-gray-500">
                  {filteredMedia.length > 0
                    ? `${(currentPage - 1) * pageSize + 1} to ${Math.min(currentPage * pageSize, filteredMedia.length)} of ${filteredMedia.length}`
                    : "0 results"}
                </span>
                <div className="flex items-center gap-1">
                  {renderPageNumbers()}
                </div>
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <Select
                    value={pageSize}
                    onChange={(v) => {
                      setPageSize(v);
                      setCurrentPage(1);
                    }}
                    options={PAGE_SIZE_OPTIONS}
                    size="small"
                    className="w-[110px]"
                  />
                  <span className="text-sm text-gray-500">Go to</span>
                  <Input
                    size="small"
                    className="w-14"
                    value={currentPage > 0 ? String(currentPage) : ""}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      if (!isNaN(val) && val >= 1 && val <= totalPages) {
                        setCurrentPage(val);
                      }
                    }}
                    onPressEnter={(e) => {
                      const val = parseInt(e.currentTarget.value, 10);
                      if (!isNaN(val) && val >= 1 && val <= totalPages) {
                        setCurrentPage(val);
                      }
                    }}
                  />
                  <span className="text-sm text-gray-500">Page</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4">
            <Button onClick={handleClose}>Cancel</Button>
            <Button
              type="primary"
              disabled={selectedIds.size === 0}
              onClick={handleConfirm}
              className="!bg-[#0073ea] !border-[#0073ea] hover:!bg-[#0060c6]"
            >
              Insert
            </Button>
          </div>
        </div>
      </div>

      <Modal
        title="Create New Folder"
        open={createFolderVisible}
        onCancel={() => {
          setCreateFolderVisible(false);
          setNewFolderName("");
        }}
        onOk={handleCreateFolder}
        okText="Create"
        cancelText="Cancel"
      >
        <div className="py-4">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Folder Name
          </label>
          <Input
            placeholder="Enter folder name"
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            onPressEnter={handleCreateFolder}
            autoFocus
          />
        </div>
      </Modal>
    </>
  );
}
