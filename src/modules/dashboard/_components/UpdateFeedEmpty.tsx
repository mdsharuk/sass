"use client";

import React from "react";
import { MessageCircle } from "lucide-react";

export function UpdateFeedEmpty() {
  return (
    <div className="py-16 text-center">
      <div className="mb-6 flex justify-center">
        <div className="text-6xl">👥</div>
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        No unread updates
      </h3>
      <p className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
        To revisit updates you've already read, change the filter at the top
        left corner of your feed.
      </p>
    </div>
  );
}
