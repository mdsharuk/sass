"use client";

import React from "react";
import { Star } from "lucide-react";

interface CardProps {
  id: string;
  name: string;
  icon: string;
  preview: string;
  path: string;
  isFavorite: boolean;
  onFavoriteToggle: (id: string) => void;
}

export function RecentlyVisitedCard({
  id,
  name,
  icon,
  preview,
  path,
  isFavorite,
  onFavoriteToggle,
}: CardProps) {
  return (
    <div className="w-full bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg hover:border-gray-300 transition-all duration-300 group cursor-pointer">
      {/* Preview */}
      <div
        className="h-40 w-full flex items-center justify-center text-5xl relative overflow-hidden"
        style={{ background: preview }}
      >
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors"></div>
        <span className="relative z-10">{icon}</span>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-gray-900 text-sm flex-1 group-hover:text-blue-600 transition-colors line-clamp-2">
            {name}
          </h3>
          <button
            onClick={() => onFavoriteToggle(id)}
            className="shrink-0 p-1 hover:bg-gray-100 rounded transition-colors ml-2"
          >
            <Star
              size={16}
              className={`transition-colors ${
                isFavorite
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-300 hover:text-gray-400"
              }`}
            />
          </button>
        </div>

        {/* Breadcrumb */}
        <p className="text-xs text-gray-500 line-clamp-1">{path}</p>
      </div>
    </div>
  );
}
