import Link from "next/link";
import { headers } from "next/headers";
import { MOCK_PERMOHONAN } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { StatCard } from "@/components/portal/StatCard";
import { StatusBadge } from "@/components/ui/StatusBadge";

export default function LembagaSertifikasiDashboard() {
  const headerList = headers();
  const userName = headerList.get("x-user-name") ?? "Pengguna";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900">
          Dasbor Lembaga Sertifikasi
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Selamat datang, {userName}. Pantau permohonan dan penugasan auditor.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Permohonan Masuk" value="12" subtitle="Menunggu verifikasi" />
        <StatCard
          title="Audit Berjalan"
          value="5"
          subtitle="Di lapangan"
          colorClass="text-accent"
        />
        <StatCard
          title="Auditor Aktif"
          value="8"
          subtitle="Terdaftar di LS"
          colorClass="text-blue-600"
        />
        <StatCard
          title="Sertifikat Diterbitkan"
          value="43"
          subtitle="Tahun ini"
          colorClass="text-green-600"
        />
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Permohonan Perlu Tindakan</CardTitle>
            <Link
              href="/lembaga-sertifikasi/permohonan"
              className="text-sm text-primary hover:underline"
            >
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
                <th className="px-6 py-3">Lokasi</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Tindakan</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_PERMOHONAN.slice(0, 3).map((p) => (
                <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-6 py-3 font-mono text-xs text-gray-700">{p.id}</td>
                  <td className="px-6 py-3 font-medium text-gray-900">{p.pemohon}</td>
                  <td className="px-6 py-3 text-gray-600">{p.lokasi}</td>
                  <td className="px-6 py-3">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="px-6 py-3">
                    <Link
                      href={`/lembaga-sertifikasi/permohonan/${p.id}`}
                      className="text-xs text-primary hover:underline"
                    >
                      Tinjau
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
