"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { Drawer } from "antd";
import type { RootState } from "@/store";
import {
  ChevronDown,
  ChevronRight,
  Circle,
  type LucideIcon,
} from "lucide-react";
import * as LucideIcons from "lucide-react";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

type MenuItem = {
  id: string;
  title: string;
  url?: string;
  icon?: string;
  isVisible?: boolean;
  parentId?: string | null;
  children?: MenuItem[];
};

export function Sidebar({ isOpen = true, onClose }: SidebarProps) {
  const pathname = usePathname();
  const modules = useSelector((s: RootState) => s.nav.modules);
  const hiddenRootMenus = new Set(["profile", "profile settings"]);
  const menuTextStyle = {
    fontFamily:
      'Figtree, Roboto, "Noto Sans Hebrew", "Noto Kufi Arabic", "Noto Sans JP", sans-serif',
    fontSize: "14px",
    lineHeight: "20px",
    fontWeight: 400,
    letterSpacing: "normal",
    color: "#333333",
  } as const;

  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  const toggleMenu = (menuId: string) => {
    setExpandedMenus((prev) =>
      prev.includes(menuId)
        ? prev.filter((id) => id !== menuId)
        : [...prev, menuId],
    );
  };

  const isActive = (url?: string) => {
    if (!url) return false;
    return pathname === url || pathname.startsWith(`${url}/`);
  };

  const buildMenuTree = (items: MenuItem[]) => {
    const visibleItems = items.filter((item) => item.isVisible !== false);
    const hasFlatStructure = visibleItems.some((item) => !!item.parentId);

    const normalizeNested = (nodes: MenuItem[]): MenuItem[] => {
      return nodes
        .filter((node) => node.isVisible !== false)
        .map((node) => ({
          ...node,
          children: normalizeNested(node.children || []),
        }));
    };

    if (!hasFlatStructure) {
      return normalizeNested(visibleItems);
    }

    const map = new Map<string, MenuItem>();
    const roots: MenuItem[] = [];

    visibleItems.forEach((item) => {
      map.set(item.id, { ...item, children: [] });
    });

    visibleItems.forEach((item) => {
      const menuItem = map.get(item.id);
      if (!menuItem) return;

      if (item.parentId && map.has(item.parentId)) {
        map.get(item.parentId)?.children?.push(menuItem);
      } else {
        roots.push(menuItem);
      }
    });

    return roots;
  };

  const menuItems = useMemo(() => {
    return modules
      .flatMap((mod) => buildMenuTree(mod.menuTree || []))
      .filter((item) => !hiddenRootMenus.has(item.title.trim().toLowerCase()));
  }, [modules]);

  const resolveIcon = (iconName?: string): LucideIcon => {
    const icon = iconName
      ? (LucideIcons[iconName as keyof typeof LucideIcons] as LucideIcon)
      : undefined;

    return icon || Circle;
  };

  const renderMenuItem = (item: MenuItem, level = 0) => {
    const hasChildren = !!item.children?.length;
    const active = isActive(item.url);
    const expanded = expandedMenus.includes(item.id);
    const Icon = resolveIcon(item.icon);

    const itemClass = active ? "bg-[#F3EEFF] font-normal" : "hover:bg-slate-50";

    if (hasChildren) {
      return (
        <div key={item.id}>
          <button
            onClick={() => toggleMenu(item.id)}
            className={`group flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-all duration-200 ${itemClass}`}
            style={{ paddingLeft: `${level * 14 + 12}px` }}
          >
            <Icon
              size={level === 0 ? 16 : 14}
              className="shrink-0 text-[#333333]"
            />

            <span className="flex-1 truncate text-left" style={menuTextStyle}>
              {item.title}
            </span>

            {expanded ? (
              <ChevronDown size={15} className="shrink-0 text-current" />
            ) : (
              <ChevronRight size={15} className="shrink-0 text-current" />
            )}
          </button>

          {expanded && (
            <div className="mt-1 space-y-1">
              {item.children?.map((child) => renderMenuItem(child, level + 1))}
            </div>
          )}
        </div>
      );
    }

    return (
      <Link
        key={item.id}
        href={item.url || "#"}
        onClick={onClose}
        className={`group flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-all duration-200 ${itemClass}`}
        style={{ paddingLeft: `${level * 14 + 12}px` }}
      >
        <Icon
          size={level === 0 ? 16 : 14}
          className="shrink-0 text-[#333333]"
        />

        <span className="truncate" style={menuTextStyle}>
          {item.title}
        </span>
      </Link>
    );
  };

  const menuContent = (
    <nav className="px-4 py-6">
      <div className="space-y-1">
        {menuItems.length > 0 ? (
          menuItems.map((item) => renderMenuItem(item))
        ) : (
          <div className="rounded-lg border border-dashed border-slate-200 p-4 text-center text-sm text-slate-400">
            No menu found
          </div>
        )}
      </div>
    </nav>
  );

  return (
    <>
      <aside className="hidden h-screen  shrink-0 overflow-y-auto border-r border-slate-100 bg-white lg:block">
        {menuContent}
      </aside>

      <Drawer
        title={
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0073ea] text-sm font-bold text-white">
              M4
            </div>
            <span className="text-base font-bold text-slate-900">m4yours</span>
          </div>
        }
        placement="left"
        open={isOpen}
        onClose={onClose}
        width={288}
        className="m4-mobile-drawer"
        rootClassName="m4-mobile-drawer-root"
        styles={{
          body: { padding: 0 },
          header: { padding: "16px 18px" },
        }}
      >
        {menuContent}
      </Drawer>
    </>
  );
}

export default Sidebar;
