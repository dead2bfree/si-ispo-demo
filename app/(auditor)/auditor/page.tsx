import Link from "next/link";
import { headers } from "next/headers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { StatCard } from "@/components/portal/StatCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Button } from "@/components/ui/Button";

const MOCK_PENUGASAN = [
  {
    id: "ISPO-2024-002",
    pemohon: "CV. Kebun Lestari",
    lokasi: "Sumatera Selatan",
    jadwal: "2024-03-10",
    status: "Penjadwalan Audit",
  },
  {
    id: "ISPO-2024-003",
    pemohon: "PT. Hijau Nusantara",
    lokasi: "Riau",
    jadwal: "2024-03-15",
    status: "Audit Lapangan",
  },
];

export default function AuditorDashboard() {
  const headerList = headers();
  const userName = headerList.get("x-user-name") ?? "Pengguna";

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-900">
            Dasbor Auditor
          </h1>
          <p className="mt-1 text-sm text-gray-500">Selamat datang, {userName}.</p>
        </div>
        <Link href="/auditor/laporan/baru">
          <Button>📤 Upload Laporan</Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Penugasan Aktif" value="2" subtitle="Sedang berjalan" />
        <StatCard
          title="Audit Selesai"
          value="14"
          subtitle="Total sepanjang masa"
          colorClass="text-green-600"
        />
        <StatCard
          title="Laporan Ditunggu"
          value="1"
          subtitle="Perlu diunggah"
          colorClass="text-accent"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Penugasan Audit Saya</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50 text-left text-xs font-medium text-gray-500">
                <th className="px-6 py-3">ID Permohonan</th>
                <th className="px-6 py-3">Pemohon</th>
                <th className="px-6 py-3">Lokasi</th>
                <th className="px-6 py-3">Jadwal</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_PENUGASAN.map((p) => (
                <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-6 py-3 font-mono text-xs text-gray-700">{p.id}</td>
                  <td className="px-6 py-3 font-medium text-gray-900">{p.pemohon}</td>
                  <td className="px-6 py-3 text-gray-600">{p.lokasi}</td>
                  <td className="px-6 py-3 text-gray-600">{p.jadwal}</td>
                  <td className="px-6 py-3">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="px-6 py-3">
                    <Link
                      href={`/auditor/laporan/baru?permohonan=${p.id}`}
                      className="text-xs text-primary hover:underline"
                    >
                      Upload Laporan
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
