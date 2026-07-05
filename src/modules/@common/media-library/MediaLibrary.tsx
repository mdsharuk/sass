"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import {
  Table,
  Input,
  Select,
  Button,
  Space,
  Tag,
  Modal,
  Dropdown,
  Tooltip,
  message,
  Progress,
  Avatar,
  Popconfirm,
} from "antd";
import {
  SearchOutlined,
  AppstoreOutlined,
  UnorderedListOutlined,
  FileImageOutlined,
  VideoCameraOutlined,
  AudioOutlined,
  FileTextOutlined,
  FileOutlined,
  DeleteOutlined,
  DownloadOutlined,
  EyeOutlined,
  EditOutlined,
  FolderOpenOutlined,
  FolderOutlined,
  MoreOutlined,
  FolderAddOutlined,
  ReloadOutlined,
  CheckCircleFilled,
} from "@ant-design/icons";
import type { ColumnsType, TablePaginationConfig } from "antd/es/table";
import type { FilterValue, SorterResult } from "antd/es/table/interface";
import type {
  MediaItem,
  MediaFileType,
  MediaViewMode,
  MediaFilters,
  MediaFolder,
} from "./media-library.types";
import { FILE_TYPE_OPTIONS, DEMO_MEDIA } from "./media-library.constants";
import MediaCard from "./MediaCard";
import MediaPreview from "./MediaPreview";

function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}

function getFileTypeIcon(fileType: MediaFileType) {
  switch (fileType) {
    case "image":
      return <FileImageOutlined style={{ color: "#1677ff" }} />;
    case "video":
      return <VideoCameraOutlined style={{ color: "#722ed1" }} />;
    case "audio":
      return <AudioOutlined style={{ color: "#13c2c2" }} />;
    case "document":
      return <FileTextOutlined style={{ color: "#52c41a" }} />;
    default:
      return <FileOutlined style={{ color: "#8c8c8c" }} />;
  }
}

function getFileTypeColor(fileType: MediaFileType): string {
  switch (fileType) {
    case "image":
      return "blue";
    case "video":
      return "purple";
    case "audio":
      return "cyan";
    case "document":
      return "green";
    default:
      return "default";
  }
}

const DEFAULT_FOLDERS: MediaFolder[] = [
  { id: "all", name: "All", itemCount: 184, createdAt: "2024-01-01" },
  { id: "category", name: "category", itemCount: 32, createdAt: "2024-01-15" },
  { id: "og-image", name: "OG image", itemCount: 18, createdAt: "2024-02-01" },
  { id: "global-resources", name: "Global Resources", itemCount: 45, createdAt: "2024-02-10" },
  { id: "blog-image", name: "Blog Image", itemCount: 56, createdAt: "2024-03-01" },
];

export default function MediaLibrary() {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>(DEMO_MEDIA);
  const [folders, setFolders] = useState<MediaFolder[]>(DEFAULT_FOLDERS);
  const [viewMode, setViewMode] = useState<MediaViewMode>("grid");
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [filters, setFilters] = useState<MediaFilters>({
    search: "",
    fileType: "all",
    folder: "all",
    sortBy: "uploadedAt",
    sortOrder: "desc",
  });
  const [previewItem, setPreviewItem] = useState<MediaItem | null>(null);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [uploadModalVisible, setUploadModalVisible] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [editingItem, setEditingItem] = useState<MediaItem | null>(null);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [createFolderVisible, setCreateFolderVisible] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [pagination, setPagination] = useState<TablePaginationConfig>({
    current: 1,
    pageSize: 12,
    total: 0,
    showSizeChanger: true,
    showQuickJumper: true,
    pageSizeOptions: ["12", "24", "48", "96"],
    showTotal: (total, range) =>
      `${range[0]}-${range[1]} of ${total} files`,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredMedia = useMemo(() => {
    let result = [...mediaItems];

    if (filters.search) {
      const search = filters.search.toLowerCase();
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(search) ||
          item.tags?.some((tag) => tag.toLowerCase().includes(search)),
      );
    }

    if (filters.fileType !== "all") {
      result = result.filter((item) => item.fileType === filters.fileType);
    }

    if (filters.folder !== "all") {
      result = result.filter((item) => item.folder === filters.folder);
    }

    result.sort((a, b) => {
      let comparison = 0;
      switch (filters.sortBy) {
        case "name":
          comparison = a.name.localeCompare(b.name);
          break;
        case "size":
          comparison = a.size - b.size;
          break;
        case "uploadedAt":
          comparison =
            new Date(a.uploadedAt).getTime() -
            new Date(b.uploadedAt).getTime();
          break;
        case "type":
          comparison = a.fileType.localeCompare(b.fileType);
          break;
      }
      return filters.sortOrder === "asc" ? comparison : -comparison;
    });

    return result;
  }, [mediaItems, filters]);

  const paginatedMedia = useMemo(() => {
    const start = ((pagination.current || 1) - 1) * (pagination.pageSize || 12);
    const end = start + (pagination.pageSize || 12);
    return filteredMedia.slice(start, end);
  }, [filteredMedia, pagination.current, pagination.pageSize]);

  const handleUpload = useCallback(
    (files: FileList) => {
      if (files.length === 0) return;

      setIsUploading(true);
      setUploadProgress(0);
      setUploadModalVisible(true);

      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + Math.random() * 20;
        });
      }, 200);

      setTimeout(() => {
        clearInterval(interval);
        setUploadProgress(100);

        const newItems: MediaItem[] = Array.from(files).map((file) => {
          const fileType = getFileTypeFromMime(file.type);
          return {
            id: `media-${Date.now()}-${Math.random().toString(36).slice(2)}`,
            name: file.name,
            url: URL.createObjectURL(file),
            thumbnailUrl: fileType === "image" ? URL.createObjectURL(file) : undefined,
            type: file.type || "application/octet-stream",
            fileType,
            size: file.size,
            uploadedBy: "Current User",
            uploadedAt: new Date().toISOString(),
            folder: filters.folder !== "all" ? filters.folder : "images",
            tags: [],
          };
        });

        setMediaItems((prev) => [...newItems, ...prev]);
        setIsUploading(false);
        message.success(`${files.length} file(s) uploaded successfully`);
      }, 2000);
    },
    [filters.folder],
  );

  const handleDelete = useCallback(
    (ids: string[]) => {
      setMediaItems((prev) => prev.filter((item) => !ids.includes(item.id)));
      setSelectedRowKeys([]);
      message.success(`${ids.length} file(s) deleted`);
    },
    [],
  );

  const handleDownload = useCallback((item: MediaItem) => {
    const link = document.createElement("a");
    link.href = item.url;
    link.download = item.name;
    link.click();
  }, []);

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

  const handleTableChange = useCallback(
    (
      newPagination: TablePaginationConfig,
      _filters: Record<string, FilterValue | null>,
      sorter: SorterResult<MediaItem> | SorterResult<MediaItem>[],
    ) => {
      setPagination((prev) => ({
        ...prev,
        current: newPagination.current,
        pageSize: newPagination.pageSize,
      }));

      if (!Array.isArray(sorter) && sorter.field) {
        setFilters((prev) => ({
          ...prev,
          sortBy: sorter.field as MediaFilters["sortBy"],
          sortOrder: sorter.order === "ascend" ? "asc" : "desc",
        }));
      }
    },
    [],
  );

  const columns: ColumnsType<MediaItem> = [
    {
      title: "",
      dataIndex: "thumbnailUrl",
      key: "thumbnail",
      width: 60,
      render: (_, record) => (
        <Avatar
          shape="square"
          size={40}
          src={record.thumbnailUrl || record.url}
          icon={getFileTypeIcon(record.fileType)}
          style={{ backgroundColor: "#f5f5f5" }}
        />
      ),
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      sorter: true,
      render: (_, record) => (
        <div>
          <div className="font-medium text-gray-900">{record.name}</div>
          <div className="text-xs text-gray-500">
            {record.width && record.height
              ? `${record.width} x ${record.height}`
              : record.duration
                ? `${Math.floor(record.duration / 60)}:${String(record.duration % 60).padStart(2, "0")}`
                : ""}
          </div>
        </div>
      ),
    },
    {
      title: "Type",
      dataIndex: "fileType",
      key: "fileType",
      width: 120,
      sorter: true,
      render: (fileType: MediaFileType) => (
        <Tag color={getFileTypeColor(fileType)} icon={getFileTypeIcon(fileType)}>
          {fileType.charAt(0).toUpperCase() + fileType.slice(1)}
        </Tag>
      ),
    },
    {
      title: "Size",
      dataIndex: "size",
      key: "size",
      width: 100,
      sorter: true,
      render: (size: number) => (
        <span className="text-gray-600">{formatFileSize(size)}</span>
      ),
    },
    {
      title: "Uploaded By",
      dataIndex: "uploadedBy",
      key: "uploadedBy",
      width: 140,
      render: (uploadedBy: string) => (
        <span className="text-gray-600">{uploadedBy}</span>
      ),
    },
    {
      title: "Date",
      dataIndex: "uploadedAt",
      key: "uploadedAt",
      width: 140,
      sorter: true,
      render: (uploadedAt: string) => (
        <span className="text-gray-600">
          {new Date(uploadedAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
      ),
    },
    {
      title: "Tags",
      dataIndex: "tags",
      key: "tags",
      width: 180,
      render: (tags: string[]) =>
        tags?.length ? (
          <div className="flex flex-wrap gap-1">
            {tags.slice(0, 2).map((tag) => (
              <Tag key={tag} className="m-0">
                {tag}
              </Tag>
            ))}
            {tags.length > 2 && (
              <Tag className="m-0">+{tags.length - 2}</Tag>
            )}
          </div>
        ) : (
          <span className="text-gray-400">-</span>
        ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 120,
      fixed: "right",
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="Preview">
            <Button
              type="text"
              size="small"
              icon={<EyeOutlined />}
              onClick={() => {
                setPreviewItem(record);
                setPreviewVisible(true);
              }}
            />
          </Tooltip>
          <Tooltip title="Download">
            <Button
              type="text"
              size="small"
              icon={<DownloadOutlined />}
              onClick={() => handleDownload(record)}
            />
          </Tooltip>
          <Dropdown
            menu={{
              items: [
                {
                  key: "edit",
                  label: "Edit details",
                  icon: <EditOutlined />,
                  onClick: () => {
                    setEditingItem(record);
                    setEditModalVisible(true);
                  },
                },
                { type: "divider" },
                {
                  key: "delete",
                  label: "Delete",
                  icon: <DeleteOutlined />,
                  danger: true,
                  onClick: () => handleDelete([record.id]),
                },
              ],
            }}
          >
            <Button type="text" size="small" icon={<MoreOutlined />} />
          </Dropdown>
        </Space>
      ),
    },
  ];

  const allFolder = folders.find((f) => f.id === "all");
  const subFolders = folders.filter((f) => f.id !== "all");

  return (
    <div className="flex h-[calc(100vh-64px)] flex-col">
      <div className="flex flex-1 overflow-hidden">
        <div className="flex w-[220px] flex-shrink-0 flex-col border-r border-gray-200 bg-gray-50">
          <div className="p-3">
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
              className="hidden"
              onChange={(e) => {
                if (e.target.files) handleUpload(e.target.files);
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
                  setFilters((prev) => ({ ...prev, folder: allFolder.id }));
                  setPagination((prev) => ({ ...prev, current: 1 }));
                }}
                className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors ${
                  filters.folder === allFolder.id
                    ? "bg-[#0073ea] text-white"
                    : "text-gray-700 hover:bg-gray-200"
                }`}
              >
                {filters.folder === allFolder.id ? (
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
                  setFilters((prev) => ({ ...prev, folder: folder.id }));
                  setPagination((prev) => ({ ...prev, current: 1 }));
                }}
                className={`flex w-full items-center gap-2 rounded-md px-3 py-2 pl-6 text-left text-sm transition-colors ${
                  filters.folder === folder.id
                    ? "bg-[#0073ea] text-white"
                    : "text-gray-700 hover:bg-gray-200"
                }`}
              >
                {filters.folder === folder.id ? (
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
              value={filters.search}
              onChange={(e) => {
                setFilters((prev) => ({ ...prev, search: e.target.value }));
                setPagination((prev) => ({ ...prev, current: 1 }));
              }}
              className="max-w-[220px]"
              allowClear
            />
            <Select
              value={filters.fileType}
              onChange={(v) => {
                setFilters((prev) => ({ ...prev, fileType: v }));
                setPagination((prev) => ({ ...prev, current: 1 }));
              }}
              options={FILE_TYPE_OPTIONS}
              className="w-[120px]"
            />
            <div className="flex-1" />
            <Button
              icon={<ReloadOutlined />}
              onClick={() => {
                setFilters({
                  search: "",
                  fileType: "all",
                  folder: "all",
                  sortBy: "uploadedAt",
                  sortOrder: "desc",
                });
                setPagination((prev) => ({ ...prev, current: 1 }));
              }}
            >
              Reset
            </Button>
            <div className="flex items-center gap-2">
              {selectedRowKeys.length > 0 && (
                <Space>
                  <span className="text-sm text-gray-500">
                    {selectedRowKeys.length} selected
                  </span>
                  <Popconfirm
                    title="Delete selected files?"
                    onConfirm={() =>
                      handleDelete(selectedRowKeys as string[])
                    }
                    okText="Delete"
                    cancelText="Cancel"
                  >
                    <Button danger size="small" icon={<DeleteOutlined />}>
                      Delete
                    </Button>
                  </Popconfirm>
                </Space>
              )}
              <div className="flex rounded-lg border border-gray-200">
                <Tooltip title="Grid view">
                  <Button
                    type={viewMode === "grid" ? "primary" : "text"}
                    size="small"
                    icon={<AppstoreOutlined />}
                    onClick={() => setViewMode("grid")}
                    className="rounded-r-none"
                  />
                </Tooltip>
                <Tooltip title="List view">
                  <Button
                    type={viewMode === "list" ? "primary" : "text"}
                    size="small"
                    icon={<UnorderedListOutlined />}
                    onClick={() => setViewMode("list")}
                    className="rounded-l-none"
                  />
                </Tooltip>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {viewMode === "grid" ? (
              paginatedMedia.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <FolderOpenOutlined className="mb-4 text-5xl text-gray-300" />
                  <p className="text-lg font-medium text-gray-900">No files found</p>
                  <p className="mt-1 text-sm text-gray-500">
                    Upload files or adjust your filters
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                  {paginatedMedia.map((item) => (
                    <MediaCard
                      key={item.id}
                      item={item}
                      selected={selectedRowKeys.includes(item.id)}
                      onSelect={(selected) => {
                        setSelectedRowKeys((prev) =>
                          selected
                            ? [...prev, item.id]
                            : prev.filter((id) => id !== item.id),
                        );
                      }}
                      onPreview={() => {
                        setPreviewItem(item);
                        setPreviewVisible(true);
                      }}
                      onDownload={() => handleDownload(item)}
                      onDelete={() => handleDelete([item.id])}
                    />
                  ))}
                </div>
              )
            ) : (
              <Table<MediaItem>
                rowSelection={{
                  selectedRowKeys,
                  onChange: setSelectedRowKeys,
                }}
                columns={columns}
                dataSource={paginatedMedia}
                rowKey="id"
                pagination={pagination}
                onChange={handleTableChange}
                scroll={{ x: 1000 }}
                size="middle"
              />
            )}
          </div>

          <div className="flex items-center justify-between border-t border-gray-200 px-6 py-3">
            <span className="whitespace-nowrap text-sm text-gray-500">
              {filteredMedia.length > 0
                ? `${(pagination.current! - 1) * pagination.pageSize! + 1} to ${Math.min(pagination.current! * pagination.pageSize!, filteredMedia.length)} of ${filteredMedia.length}`
                : "0 results"}
            </span>
            <div className="flex items-center gap-1">
              {(() => {
                const totalPages = Math.ceil(filteredMedia.length / (pagination.pageSize || 12));
                const pages: (number | "...")[] = [];
                const cp = pagination.current || 1;
                if (totalPages <= 7) {
                  for (let i = 1; i <= totalPages; i++) pages.push(i);
                } else {
                  pages.push(1);
                  if (cp > 4) pages.push("...");
                  for (
                    let i = Math.max(2, cp - 1);
                    i <= Math.min(totalPages - 1, cp + 1);
                    i++
                  ) {
                    pages.push(i);
                  }
                  if (cp < totalPages - 3) pages.push("...");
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
                      onClick={() =>
                        setPagination((prev) => ({ ...prev, current: page }))
                      }
                      className={`flex h-8 min-w-[32px] items-center justify-center rounded border px-2 text-sm transition-colors ${
                        cp === page
                          ? "border-[#0073ea] bg-[#0073ea] text-white"
                          : "border-gray-300 bg-white text-gray-700 hover:border-[#0073ea] hover:text-[#0073ea]"
                      }`}
                    >
                      {page}
                    </button>
                  ),
                );
              })()}
            </div>
            <div className="flex items-center gap-2 whitespace-nowrap">
              <Select
                value={pagination.pageSize}
                onChange={(v) =>
                  setPagination((prev) => ({
                    ...prev,
                    pageSize: v,
                    current: 1,
                  }))
                }
                options={PAGE_SIZE_OPTIONS}
                size="small"
                className="w-[110px]"
              />
              <span className="text-sm text-gray-500">Go to</span>
              <Input
                size="small"
                className="w-14"
                value={pagination.current > 0 ? String(pagination.current) : ""}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  const totalPages = Math.ceil(filteredMedia.length / (pagination.pageSize || 12));
                  if (!isNaN(val) && val >= 1 && val <= totalPages) {
                    setPagination((prev) => ({ ...prev, current: val }));
                  }
                }}
              />
              <span className="text-sm text-gray-500">Page</span>
            </div>
          </div>
        </div>
      </div>

      <MediaPreview
        item={previewItem}
        visible={previewVisible}
        onClose={() => {
          setPreviewVisible(false);
          setPreviewItem(null);
        }}
        onDownload={handleDownload}
      />

      <Modal
        title="Upload Progress"
        open={uploadModalVisible}
        onCancel={() => !isUploading && setUploadModalVisible(false)}
        footer={null}
        closable={!isUploading}
      >
        <div className="space-y-4 py-4">
          <Progress percent={Math.min(Math.round(uploadProgress), 100)} />
          {uploadProgress >= 100 ? (
            <div className="text-center">
              <CheckCircleFilled className="text-4xl text-green-500" />
              <p className="mt-2 font-medium">Upload complete!</p>
            </div>
          ) : (
            <p className="text-center text-gray-500">Uploading files...</p>
          )}
        </div>
      </Modal>

      <Modal
        title="Edit File Details"
        open={editModalVisible}
        onCancel={() => {
          setEditModalVisible(false);
          setEditingItem(null);
        }}
        onOk={() => {
          if (editingItem) {
            setMediaItems((prev) =>
              prev.map((item) =>
                item.id === editingItem.id ? editingItem : item,
              ),
            );
            message.success("File details updated");
          }
          setEditModalVisible(false);
          setEditingItem(null);
        }}
        okText="Save"
      >
        {editingItem && (
          <div className="space-y-4 py-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                File Name
              </label>
              <Input
                value={editingItem.name}
                onChange={(e) =>
                  setEditingItem({ ...editingItem, name: e.target.value })
                }
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Alt Text
              </label>
              <Input
                value={editingItem.alt || ""}
                onChange={(e) =>
                  setEditingItem({ ...editingItem, alt: e.target.value })
                }
                placeholder="Describe this file..."
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Tags (comma separated)
              </label>
              <Input
                value={editingItem.tags?.join(", ") || ""}
                onChange={(e) =>
                  setEditingItem({
                    ...editingItem,
                    tags: e.target.value
                      .split(",")
                      .map((t) => t.trim())
                      .filter(Boolean),
                  })
                }
                placeholder="tag1, tag2, tag3"
              />
            </div>
            <div className="rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
              <p>Type: {editingItem.type}</p>
              <p>Size: {formatFileSize(editingItem.size)}</p>
              <p>
                Uploaded:{" "}
                {new Date(editingItem.uploadedAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        )}
      </Modal>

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
    </div>
  );
}

const PAGE_SIZE_OPTIONS = [
  { label: "12 / page", value: 12 },
  { label: "24 / page", value: 24 },
  { label: "48 / page", value: 48 },
];

function getFileTypeFromMime(mimeType: string): MediaFileType {
  if (mimeType.startsWith("image/")) return "image";
  if (mimeType.startsWith("video/")) return "video";
  if (mimeType.startsWith("audio/")) return "audio";
  if (
    mimeType.includes("pdf") ||
    mimeType.includes("document") ||
    mimeType.includes("spreadsheet") ||
    mimeType.includes("presentation") ||
    mimeType.includes("text")
  ) {
    return "document";
  }
  return "other";
}
