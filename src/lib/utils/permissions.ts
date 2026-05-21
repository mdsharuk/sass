export function hasPermission(permissions: string[], key: string): boolean {
  return permissions.includes(key);
}

export function hasAnyPermission(
  permissions: string[],
  keys: string[],
): boolean {
  return keys.some((k) => permissions.includes(k));
}

export function hasAllPermissions(
  permissions: string[],
  keys: string[],
): boolean {
  return keys.every((k) => permissions.includes(k));
}
