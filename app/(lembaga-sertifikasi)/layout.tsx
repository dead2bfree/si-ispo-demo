import { headers } from "next/headers";
import { PortalNavbar } from "@/components/portal/PortalNavbar";
import { PortalSidebar } from "@/components/portal/PortalSidebar";
import type { Role } from "@/lib/rbac-matrix";

const NAV_ITEMS = [
  { label: "Dasbor", href: "/lembaga-sertifikasi", icon: "🏠" },
  { label: "Permohonan Masuk", href: "/lembaga-sertifikasi/permohonan", icon: "📥" },
  { label: "Penugasan Auditor", href: "/lembaga-sertifikasi/auditor", icon: "👤" },
  { label: "Jadwal Audit", href: "/lembaga-sertifikasi/jadwal", icon: "📅" },
  { label: "Laporan Audit", href: "/lembaga-sertifikasi/laporan", icon: "📋" },
  { label: "Penerbitan Sertifikat", href: "/lembaga-sertifikasi/sertifikat", icon: "🏅" },
  { label: "Profil LS", href: "/lembaga-sertifikasi/profil", icon: "🏢" },
];

export default function LembagaSertifikasiLayout({ children }: { children: React.ReactNode }) {
  const headerList = headers();
  const userName = headerList.get("x-user-name") ?? undefined;
  const userRole = (headerList.get("x-user-role") as Role) ?? undefined;

  return (
    <div className="min-h-screen bg-gray-50">
      <PortalNavbar portalGroup="lembaga-sertifikasi" userName={userName} userRole={userRole} />
      <div className="flex">
        <PortalSidebar items={NAV_ITEMS} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
