import { headers } from "next/headers";
import { PortalNavbar } from "@/components/portal/PortalNavbar";
import { PortalSidebar } from "@/components/portal/PortalSidebar";
import type { Role } from "@/lib/rbac-matrix";

const NAV_ITEMS = [
  { label: "Dasbor", href: "/admin", icon: "🏠" },
  { label: "Manajemen Pengguna", href: "/admin/pengguna", icon: "👥" },
  { label: "Lembaga Sertifikasi", href: "/admin/lembaga", icon: "🏛️" },
  { label: "Auditor", href: "/admin/auditor", icon: "🔍" },
  { label: "Semua Permohonan", href: "/admin/permohonan", icon: "📄" },
  { label: "Semua Sertifikat", href: "/admin/sertifikat", icon: "🏅" },
  { label: "Data Referensi", href: "/admin/referensi", icon: "📚" },
  { label: "Log Sistem", href: "/admin/log", icon: "⚙️" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const headerList = headers();
  const userName = headerList.get("x-user-name") ?? undefined;
  const userRole = (headerList.get("x-user-role") as Role) ?? undefined;

  return (
    <div className="min-h-screen bg-gray-50">
      <PortalNavbar portalGroup="admin" userName={userName} userRole={userRole} />
      <div className="flex">
        <PortalSidebar items={NAV_ITEMS} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
