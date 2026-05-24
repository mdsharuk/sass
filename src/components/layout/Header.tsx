"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api/auth.api";
import { useDispatch, useSelector } from "react-redux";
import { clearAuth } from "@/store/auth.slice";
import { clearNav } from "@/store/nav.slice";
import type { RootState } from "@/store";
import {
  Menu,
  X,
  LogOut,
  User,
  Bell,
  Search,
  HelpCircle,
  Settings,
} from "lucide-react";

interface HeaderProps {
  onMenuToggle: () => void;
  isMobileMenuOpen: boolean;
}

export function Header({ onMenuToggle, isMobileMenuOpen }: HeaderProps) {
  const router = useRouter();
  const dispatch = useDispatch();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showSearchFocus, setShowSearchFocus] = useState(false);
  const auth = useSelector((s: RootState) => s.auth);

  const handleLogout = async () => {
    try {
      await authApi.logout();
      dispatch(clearAuth());
      dispatch(clearNav());
      router.replace("/login");
    } catch (error) {
      console.error("Logout failed:", error);
      dispatch(clearAuth());
      dispatch(clearNav());
      router.replace("/login");
    }
  };

  const userEmail = auth.user?.email || "User";
  const userName = auth.user?.name || userEmail.split("@")[0];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="flex items-center justify-between h-16 px-4 md:px-6 lg:px-8">
        {/* Left Section - Logo and Menu Toggle */}
        <div className="flex items-center gap-6">
          <button
            onClick={onMenuToggle}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X size={24} className="text-gray-700" />
            ) : (
              <Menu size={24} className="text-gray-700" />
            )}
          </button>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-sm">M4</span>
            </div>
            <span className="font-semibold text-gray-900 hidden sm:inline text-lg">
              m4yours
            </span>
          </div>
        </div>

        {/* Center Section - Search */}
        <div className="hidden md:flex items-center flex-1 max-w-sm mx-8">
          <div className="relative w-full">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search..."
              onFocus={() => setShowSearchFocus(true)}
              onBlur={() => setShowSearchFocus(false)}
              className={`w-full pl-10 pr-4 py-2 rounded-lg border ${
                showSearchFocus
                  ? "border-blue-500 ring-1 ring-blue-100"
                  : "border-gray-200"
              } bg-gray-50 text-gray-900 placeholder-gray-500 transition-all focus:outline-none`}
            />
          </div>
        </div>

        {/* Right Section - Actions and Profile */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Help Icon */}
          <button
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 hidden sm:block"
            title="Help"
          >
            <HelpCircle size={20} />
          </button>

          {/* Notifications */}
          <button
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative text-gray-600"
            title="Notifications"
          >
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Divider */}
          <div className="hidden sm:block w-px h-6 bg-gray-200"></div>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-3 px-2 py-1.5 hover:bg-gray-100 rounded-lg transition-colors group"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                <span className="text-white text-sm font-semibold">
                  {userName.charAt(0).toUpperCase()}
                </span>
              </div>
              <span className="text-sm font-medium text-gray-700 hidden md:inline max-w-[120px] truncate">
                {userName}
              </span>
            </button>

            {/* Dropdown Menu */}
            {showDropdown && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-10">
                {/* User Info */}
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-sm font-semibold text-gray-900">
                    {userName}
                  </p>
                  <p className="text-xs text-gray-500 truncate">{userEmail}</p>
                </div>

                {/* Menu Items */}
                <a
                  href="#"
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors"
                >
                  <User size={16} className="text-gray-500" />
                  Profile
                </a>

                <a
                  href="#"
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors"
                >
                  <Settings size={16} className="text-gray-500" />
                  Settings
                </a>

                {/* Logout */}
                <div className="border-t border-gray-100 pt-2 mt-2">
                  <button
                    onClick={() => {
                      setShowDropdown(false);
                      handleLogout();
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 transition-colors"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
