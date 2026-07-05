"use client";

import React from "react";
import { Checkbox, Dropdown, Tooltip } from "antd";
import {
  EyeOutlined,
  DownloadOutlined,
  DeleteOutlined,
  MoreOutlined,
  FileImageOutlined,
  VideoCameraOutlined,
  AudioOutlined,
  FileTextOutlined,
  FileOutlined,
  PlayCircleOutlined,
} from "@ant-design/icons";
import type { MediaItem } from "./media-library.types";

function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}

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

interface MediaCardProps {
  item: MediaItem;
  selected: boolean;
  onSelect: (selected: boolean) => void;
  onPreview: () => void;
  onDownload: () => void;
  onDelete: () => void;
}

export default function MediaCard({
  item,
  selected,
  onSelect,
  onPreview,
  onDownload,
  onDelete,
}: MediaCardProps) {
  const isMedia = item.fileType === "image" || item.fileType === "video";

  return (
    <div
      className={`group relative cursor-pointer overflow-hidden rounded-xl border-2 transition-all ${
        selected
          ? "border-blue-500 bg-blue-50"
          : "border-gray-200 hover:border-gray-300 hover:shadow-md"
      }`}
      onClick={onPreview}
    >
      <div className="absolute left-2 top-2 z-10">
        <Checkbox
          checked={selected}
          onChange={(e) => {
            e.stopPropagation();
            onSelect(e.target.checked);
          }}
          onClick={(e) => e.stopPropagation()}
          className="opacity-0 group-hover:opacity-100 transition-opacity"
        />
      </div>

      <div className="absolute right-2 top-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
        <Dropdown
          menu={{
            items: [
              {
                key: "preview",
                label: "Preview",
                icon: <EyeOutlined />,
                onClick: (e) => {
                  e.domEvent.stopPropagation();
                  onPreview();
                },
              },
              {
                key: "download",
                label: "Download",
                icon: <DownloadOutlined />,
                onClick: (e) => {
                  e.domEvent.stopPropagation();
                  onDownload();
                },
              },
              { type: "divider" },
              {
                key: "delete",
                label: "Delete",
                icon: <DeleteOutlined />,
                danger: true,
                onClick: (e) => {
                  e.domEvent.stopPropagation();
                  onDelete();
                },
              },
            ],
          }}
          trigger={["click"]}
        >
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-gray-600 shadow-sm hover:bg-white hover:text-gray-900"
            onClick={(e) => e.stopPropagation()}
          >
            <MoreOutlined />
          </button>
        </Dropdown>
      </div>

      <div className="relative aspect-square bg-gray-100">
        {isMedia && item.thumbnailUrl ? (
          <img
            src={item.thumbnailUrl}
            alt={item.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-4xl text-gray-300">
            {getFileTypeIcon(item.fileType)}
          </div>
        )}

        {item.fileType === "video" && (
          <div className="absolute inset-0 flex items-center justify-center">
            <PlayCircleOutlined className="text-4xl text-white drop-shadow-lg" />
          </div>
        )}

        {item.fileType === "audio" && (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-100 to-blue-100">
            <AudioOutlined className="text-4xl text-purple-400" />
          </div>
        )}
      </div>

      <div className="p-3">
        <Tooltip title={item.name}>
          <p className="truncate text-sm font-medium text-gray-900">{item.name}</p>
        </Tooltip>
        <div className="mt-1 flex items-center justify-between text-xs text-gray-500">
          <span>{formatFileSize(item.size)}</span>
          {item.duration && (
            <span>
              {Math.floor(item.duration / 60)}:
              {String(item.duration % 60).padStart(2, "0")}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
