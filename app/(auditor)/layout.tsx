import { headers } from "next/headers";
import { PortalNavbar } from "@/components/portal/PortalNavbar";
import { PortalSidebar } from "@/components/portal/PortalSidebar";
import type { Role } from "@/lib/rbac-matrix";

const NAV_ITEMS = [
  { label: "Dasbor", href: "/auditor", icon: "🏠" },
  { label: "Penugasan Saya", href: "/auditor/penugasan", icon: "📋" },
  { label: "Jadwal Audit", href: "/auditor/jadwal", icon: "📅" },
  { label: "Upload Laporan", href: "/auditor/laporan/baru", icon: "📤" },
  { label: "Laporan Saya", href: "/auditor/laporan", icon: "📁" },
  { label: "Profil Auditor", href: "/auditor/profil", icon: "👤" },
];

export default function AuditorLayout({ children }: { children: React.ReactNode }) {
  const headerList = headers();
  const userName = headerList.get("x-user-name") ?? undefined;
  const userRole = (headerList.get("x-user-role") as Role) ?? undefined;

  return (
    <div className="min-h-screen bg-gray-50">
      <PortalNavbar portalGroup="auditor" userName={userName} userRole={userRole} />
      <div className="flex">
        <PortalSidebar items={NAV_ITEMS} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
