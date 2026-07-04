import { navigationItems } from "@/config/navigation";
import type { Role } from "@/types/auth";
import type { ModuleId } from "@/types/navigation";

export function canAccessModule(role: Role, moduleId: ModuleId) {
  const navigationItem = navigationItems.find((item) => item.id === moduleId);
  return navigationItem ? navigationItem.allowedRoles.includes(role) : false;
}

export function getNavigationForRole(role: Role) {
  return navigationItems.filter((item) => canAccessModule(role, item.id));
}
