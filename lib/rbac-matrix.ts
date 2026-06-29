export type Role =
  | "pelaku_usaha"
  | "lembaga_sertifikasi"
  | "auditor"
  | "komite"
  | "admin";

export type RouteGroup =
  | "publik"
  | "pelaku-usaha"
  | "lembaga-sertifikasi"
  | "auditor"
  | "komite"
  | "admin";

export const RBAC_MATRIX: Record<Role, RouteGroup[]> = {
  pelaku_usaha: ["publik", "pelaku-usaha"],
  lembaga_sertifikasi: ["publik", "lembaga-sertifikasi"],
  auditor: ["publik", "auditor"],
  komite: ["publik", "komite"],
  admin: ["publik", "pelaku-usaha", "lembaga-sertifikasi", "auditor", "komite", "admin"],
};

export const ROUTE_GROUP_TO_ROLE: Partial<Record<RouteGroup, Role[]>> = {
  "pelaku-usaha": ["pelaku_usaha", "admin"],
  "lembaga-sertifikasi": ["lembaga_sertifikasi", "admin"],
  auditor: ["auditor", "admin"],
  komite: ["komite", "admin"],
  admin: ["admin"],
};

export function canAccess(role: Role, group: RouteGroup): boolean {
  return RBAC_MATRIX[role]?.includes(group) ?? false;
}

export const PORTAL_LABELS: Record<RouteGroup, string> = {
  publik: "Portal Publik",
  "pelaku-usaha": "Portal Pelaku Usaha",
  "lembaga-sertifikasi": "Portal Lembaga Sertifikasi",
  auditor: "Portal Auditor",
  komite: "Portal Komite ISPO",
  admin: "Portal Administrator",
};

export const ROLE_LABELS: Record<Role, string> = {
  pelaku_usaha: "Pelaku Usaha",
  lembaga_sertifikasi: "Lembaga Sertifikasi",
  auditor: "Auditor",
  komite: "Komite ISPO",
  admin: "Administrator",
};

export function getDefaultPortal(role: Role): string {
  const portals = RBAC_MATRIX[role];
  const preferred = portals.find((p) => p !== "publik");
  return preferred ? `/${preferred}` : "/";
}
