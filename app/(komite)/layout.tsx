import { headers } from "next/headers";
import { PortalNavbar } from "@/components/portal/PortalNavbar";
import { PortalSidebar } from "@/components/portal/PortalSidebar";
import type { Role } from "@/lib/rbac-matrix";

const NAV_ITEMS = [
  { label: "Dasbor", href: "/komite", icon: "🏠" },
  { label: "Antrean Sidang", href: "/komite/sidang", icon: "⚖️" },
  { label: "Tinjauan Laporan", href: "/komite/tinjauan", icon: "🔎" },
  { label: "Putusan", href: "/komite/putusan", icon: "📜" },
  { label: "Riwayat Sidang", href: "/komite/riwayat", icon: "📁" },
  { label: "Profil Komite", href: "/komite/profil", icon: "👤" },
];

export default function KomiteLayout({ children }: { children: React.ReactNode }) {
  const headerList = headers();
  const userName = headerList.get("x-user-name") ?? undefined;
  const userRole = (headerList.get("x-user-role") as Role) ?? undefined;

  return (
    <div className="min-h-screen bg-gray-50">
      <PortalNavbar portalGroup="komite" userName={userName} userRole={userRole} />
      <div className="flex">
        <PortalSidebar items={NAV_ITEMS} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
