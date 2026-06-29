import { PortalNavbar } from "@/components/portal/PortalNavbar";
import { PortalSidebar } from "@/components/portal/PortalSidebar";

const NAV_ITEMS = [
  { label: "Beranda Publik", href: "/publik", icon: "🏠" },
  { label: "Cari Sertifikat", href: "/publik/sertifikat", icon: "🔍" },
  { label: "Statistik", href: "/publik/statistik", icon: "📊" },
  { label: "Regulasi", href: "/publik/regulasi", icon: "📋" },
];

export default function PublikLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <PortalNavbar portalGroup="publik" />
      <div className="flex">
        <PortalSidebar items={NAV_ITEMS} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
