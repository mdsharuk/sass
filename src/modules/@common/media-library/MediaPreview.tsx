"use client";

import React from "react";
import { Modal, Button, Space, Tag, Descriptions } from "antd";
import {
  DownloadOutlined,
  FileImageOutlined,
  VideoCameraOutlined,
  AudioOutlined,
  FileTextOutlined,
  FileOutlined,
  CloseOutlined,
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

function getFileTypeColor(fileType: MediaItem["fileType"]): string {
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

interface MediaPreviewProps {
  item: MediaItem | null;
  visible: boolean;
  onClose: () => void;
  onDownload: (item: MediaItem) => void;
}

export default function MediaPreview({
  item,
  visible,
  onClose,
  onDownload,
}: MediaPreviewProps) {
  if (!item) return null;

  const renderPreview = () => {
    switch (item.fileType) {
      case "image":
        return (
          <div className="flex items-center justify-center bg-gray-900 p-4">
            <img
              src={item.url}
              alt={item.name}
              className="max-h-[60vh] max-w-full rounded-lg object-contain"
            />
          </div>
        );
      case "video":
        return (
          <div className="bg-gray-900 p-4">
            <video
              src={item.url}
              controls
              className="mx-auto max-h-[60vh] max-w-full rounded-lg"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        );
      case "audio":
        return (
          <div className="flex flex-col items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 p-8">
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-purple-100">
              <AudioOutlined className="text-4xl text-purple-500" />
            </div>
            <audio src={item.url} controls className="w-full max-w-md">
              Your browser does not support the audio tag.
            </audio>
          </div>
        );
      case "document":
        return (
          <div className="flex flex-col items-center justify-center bg-gray-50 p-8">
            <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-2xl bg-green-100">
              <FileTextOutlined className="text-4xl text-green-500" />
            </div>
            <p className="text-center text-lg font-medium text-gray-900">
              {item.name}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              {formatFileSize(item.size)}
            </p>
            <Button
              type="primary"
              icon={<DownloadOutlined />}
              className="mt-4"
              onClick={() => onDownload(item)}
            >
              Download File
            </Button>
          </div>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center bg-gray-50 p-8">
            <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-2xl bg-gray-200">
              <FileOutlined className="text-4xl text-gray-400" />
            </div>
            <p className="text-center text-lg font-medium text-gray-900">
              {item.name}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              {formatFileSize(item.size)}
            </p>
            <Button
              type="primary"
              icon={<DownloadOutlined />}
              className="mt-4"
              onClick={() => onDownload(item)}
            >
              Download File
            </Button>
          </div>
        );
    }
  };

  return (
    <Modal
      open={visible}
      onCancel={onClose}
      footer={null}
      width={800}
      centered
      closeIcon={<CloseOutlined className="text-white" />}
      styles={{
        mask: { backgroundColor: "rgba(0, 0, 0, 0.85)" },
        content: { padding: 0, overflow: "hidden" },
      }}
    >
      {renderPreview()}

      <div className="border-t border-gray-200 bg-white p-4">
        <div className="flex items-start justify-between">
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-lg font-semibold text-gray-900">
              {item.name}
            </h3>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-500">
              <Tag color={getFileTypeColor(item.fileType)}>
                {getFileTypeIcon(item.fileType)}{" "}
                {item.fileType.charAt(0).toUpperCase() + item.fileType.slice(1)}
              </Tag>
              <span>{formatFileSize(item.size)}</span>
              {item.width && item.height && (
                <span>
                  {item.width} x {item.height}
                </span>
              )}
              {item.duration && (
                <span>
                  {Math.floor(item.duration / 60)}:
                  {String(item.duration % 60).padStart(2, "0")}
                </span>
              )}
            </div>
            {item.tags && item.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1">
                {item.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            )}
          </div>
          <Space>
            <Button
              icon={<DownloadOutlined />}
              onClick={() => onDownload(item)}
            >
              Download
            </Button>
          </Space>
        </div>

        <div className="mt-3 border-t border-gray-100 pt-3">
          <Descriptions size="small" column={3}>
            <Descriptions.Item label="Uploaded by">
              {item.uploadedBy}
            </Descriptions.Item>
            <Descriptions.Item label="Upload date">
              {new Date(item.uploadedAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </Descriptions.Item>
            <Descriptions.Item label="File type">{item.type}</Descriptions.Item>
          </Descriptions>
        </div>
      </div>
    </Modal>
  );
}
