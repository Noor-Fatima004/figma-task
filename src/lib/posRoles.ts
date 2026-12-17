// POS (Point of Sale) roles & permissions

export const POS_ROLES = ["admin", "manager", "cashier"] as const;
export type PosRole = (typeof POS_ROLES)[number];

export const POS_PERMISSIONS = [
  "pos:view", // POS screen kholna
  "pos:sell", // sale create karna
  "pos:discount", // discount lagana
  "pos:refund", // refund / return karna
  "pos:void", // sale cancel karna
  "pos:report", // daily sales report dekhna
] as const;
export type PosPermission = (typeof POS_PERMISSIONS)[number];

export const POS_ROLE_PERMISSIONS: Record<PosRole, readonly PosPermission[]> = {
  // Poora access
  admin: ["pos:view", "pos:sell", "pos:discount", "pos:refund", "pos:void", "pos:report"],
  // Sale + discount + refund + report (store manager)
  manager: ["pos:view", "pos:sell", "pos:discount", "pos:refund", "pos:report"],
  // Sirf sale karna
  cashier: ["pos:view", "pos:sell"],
};

export function isPosRole(role: unknown): role is PosRole {
  return typeof role === "string" && (POS_ROLES as readonly string[]).includes(role);
}

export function hasPosPermission(role: unknown, permission: PosPermission): boolean {
  if (!isPosRole(role)) return false;
  return POS_ROLE_PERMISSIONS[role].includes(permission);
}
