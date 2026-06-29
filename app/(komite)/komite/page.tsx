import Link from "next/link";
import { headers } from "next/headers";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { StatCard } from "@/components/portal/StatCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Button } from "@/components/ui/Button";

const MOCK_SIDANG = [
  {
    id: "ISPO-2024-001",
    pemohon: "PT. Sawit Makmur Jaya",
    tanggalSidang: "2024-03-20",
    status: "Sidang Komite",
  },
];

export default function KomiteDashboard() {
  const headerList = headers();
  const userName = headerList.get("x-user-name") ?? "Pengguna";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900">
          Dasbor Komite ISPO
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Selamat datang, {userName}. Antrean sidang dan putusan sertifikasi.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Menunggu Sidang" value="3" subtitle="Perlu penjadwalan" colorClass="text-accent" />
        <StatCard title="Sidang Bulan Ini" value="5" subtitle="Dijadwalkan" />
        <StatCard
          title="Putusan Diterbitkan"
          value="89"
          subtitle="Sepanjang masa"
          colorClass="text-green-600"
        />
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Antrean Sidang</CardTitle>
            <Link href="/komite/sidang" className="text-sm text-primary hover:underline">
              Lihat Semua →
            </Link>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50 text-left text-xs font-medium text-gray-500">
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Pemohon</th>
                <th className="px-6 py-3">Tanggal Sidang</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_SIDANG.map((s) => (
                <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-6 py-3 font-mono text-xs text-gray-700">{s.id}</td>
                  <td className="px-6 py-3 font-medium text-gray-900">{s.pemohon}</td>
                  <td className="px-6 py-3 text-gray-600">{s.tanggalSidang}</td>
                  <td className="px-6 py-3">
                    <StatusBadge status={s.status} />
                  </td>
                  <td className="px-6 py-3">
                    <Link
                      href={`/komite/sidang/${s.id}`}
                      className="text-xs text-primary hover:underline"
                    >
                      Buka Sidang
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
