"use client";

import React from "react";
import { X } from "lucide-react";
import { DashboardRightPanel } from "./DashboardRightPanel";

interface MobileRightPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileRightPanel({ isOpen, onClose }: MobileRightPanelProps) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-screen w-64 bg-white z-50 transform transition-transform duration-300 lg:hidden overflow-y-auto border-l border-gray-200 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <span className="font-semibold text-gray-900 text-sm">Resources</span>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-4">
          <DashboardRightPanel />
        </div>
      </div>
    </>
  );
}
