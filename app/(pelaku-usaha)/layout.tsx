import { headers } from "next/headers";
import { PortalNavbar } from "@/components/portal/PortalNavbar";
import { PortalSidebar } from "@/components/portal/PortalSidebar";
import type { Role } from "@/lib/rbac-matrix";

const NAV_ITEMS = [
  { label: "Dasbor", href: "/pelaku-usaha", icon: "🏠" },
  { label: "Permohonan Saya", href: "/pelaku-usaha/permohonan", icon: "📄" },
  { label: "Ajukan Baru", href: "/pelaku-usaha/permohonan/baru", icon: "➕" },
  { label: "Data Lahan", href: "/pelaku-usaha/lahan", icon: "🗺️" },
  { label: "Dokumen", href: "/pelaku-usaha/dokumen", icon: "📁" },
  { label: "Sertifikat", href: "/pelaku-usaha/sertifikat", icon: "🏅" },
  { label: "Profil Perusahaan", href: "/pelaku-usaha/profil", icon: "🏢" },
];

export default function PelakuUsahaLayout({ children }: { children: React.ReactNode }) {
  const headerList = headers();
  const userName = headerList.get("x-user-name") ?? undefined;
  const userRole = (headerList.get("x-user-role") as Role) ?? undefined;

  return (
    <div className="min-h-screen bg-gray-50">
      <PortalNavbar portalGroup="pelaku-usaha" userName={userName} userRole={userRole} />
      <div className="flex">
        <PortalSidebar items={NAV_ITEMS} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
