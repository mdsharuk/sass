// ============================================================================
// types/dashboard.types.ts - Dashboard Type Definitions
// ============================================================================

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  url: string;
  isActive?: boolean;
  children?: NavItem[];
}

export interface RecentlyVisited {
  id: string;
  name: string;
  icon: string;
  preview: string;
  path: string;
  isFavorite: boolean;
}

export interface Update {
  id: string;
  message: string;
  timestamp: string;
  avatar: string;
  isRead: boolean;
}

export interface SidebarSection {
  id: string;
  title: string;
  isCollapsed?: boolean;
  items: NavItem[];
}

export interface PromoCard {
  id: string;
  title: string;
  description?: string;
  icon?: string;
  image?: string;
  buttonText: string;
  buttonAction: () => void;
}
