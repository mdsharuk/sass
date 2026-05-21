export interface MenuItem {
  id: string;
  title: string;
  url: string;
  icon?: string;
  order: number;
  isVisible: boolean;
  parentId: string | null;
  children: MenuItem[];
  permissions: string[];
}

export interface MenuModule {
  moduleId: string;
  moduleName: string;
  moduleDescription?: string;
  menuTree: MenuItem[];
}
