"use client";

import React from "react";
import { ChevronRight } from "lucide-react";
import { LEARNING_RESOURCES } from "../dashboard.constants";

export function DashboardRightPanel() {
  return (
    <div className="h-full overflow-y-auto p-6 space-y-6">
      {/* Header */}
      <div>
        <h3 className="font-semibold text-gray-900 text-sm">
          Personalize your home page
        </h3>
      </div>

      {/* Vibe Promo Card */}
      <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-4 border border-gray-200 hover:border-gray-300 transition-colors">
        <div className="mb-3">
          <span className="text-3xl">🌈</span>
        </div>
        <h3 className="font-semibold text-gray-900 mb-2 text-sm">
          Make Vibe your home
        </h3>
        <p className="text-xs text-gray-600 mb-3">
          Choose a Vibe app to use as your account's home page
        </p>
        <button className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-200 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors">
          Choose app
        </button>
      </div>

      {/* Template Card */}
      <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg p-4 border border-gray-200 hover:border-gray-300 transition-colors">
        <div className="mb-3 h-24 bg-gradient-to-br from-orange-100 to-red-100 rounded-lg flex items-center justify-center">
          <span className="text-3xl">📋</span>
        </div>
        <h3 className="font-semibold text-gray-900 mb-2 text-sm">
          Boost your workflow in minutes with ready-made templates
        </h3>
        <p className="text-xs text-gray-600 mb-3">
          Use templates from monday dev to make your team more organized
        </p>
        <button className="w-full px-3 py-2 bg-white text-gray-900 border border-gray-200 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors">
          Explore templates
        </button>
      </div>

      {/* Learn & Get Inspired */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-3 text-sm">
          Learn & get inspired
        </h3>
        <div className="space-y-2">
          {LEARNING_RESOURCES.map((resource) => (
            <button
              key={resource.id}
              className="w-full p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-left group border border-gray-200 hover:border-gray-300"
            >
              <div className="flex items-start gap-3">
                <span className="text-lg mt-0.5">{resource.icon}</span>
                <div className="flex-1 text-left">
                  <p className="text-xs font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {resource.title}
                  </p>
                  <p className="text-xs text-gray-600 mt-0.5">
                    {resource.subtitle}
                  </p>
                </div>
                <ChevronRight
                  size={14}
                  className="text-gray-400 group-hover:text-gray-600 shrink-0 mt-0.5 transition-colors"
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
