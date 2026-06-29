import { PortalNavbar } from "./PortalNavbar";
import { PortalSidebar, type NavItem } from "./PortalSidebar";
import type { RouteGroup, Role } from "@/lib/rbac-matrix";

interface PortalLayoutProps {
  children: React.ReactNode;
  portalGroup: RouteGroup;
  navItems: NavItem[];
  userName?: string;
  userRole?: Role;
}

export function PortalLayout({
  children,
  portalGroup,
  navItems,
  userName,
  userRole,
}: PortalLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <PortalNavbar portalGroup={portalGroup} userName={userName} userRole={userRole} />
      <div className="flex">
        <PortalSidebar items={navItems} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
