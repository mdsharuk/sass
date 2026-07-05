export type MediaFileType = "image" | "video" | "audio" | "document" | "other";

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  thumbnailUrl?: string;
  type: string;
  fileType: MediaFileType;
  size: number;
  width?: number;
  height?: number;
  duration?: number;
  uploadedBy: string;
  uploadedAt: string;
  folder?: string;
  tags?: string[];
  alt?: string;
}

export interface MediaFolder {
  id: string;
  name: string;
  parentId?: string;
  itemCount: number;
  createdAt: string;
}

export type MediaViewMode = "grid" | "list";

export type MediaSortField = "name" | "size" | "uploadedAt" | "type";
export type MediaSortOrder = "asc" | "desc";

export interface MediaFilters {
  search: string;
  fileType: MediaFileType | "all";
  folder: string;
  sortBy: MediaSortField;
  sortOrder: MediaSortOrder;
}

export interface MediaDateRange {
  startDate: string | null;
  endDate: string | null;
}
