import Link from "next/link";
import { headers } from "next/headers";
import { MOCK_PERMOHONAN } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { StatCard } from "@/components/portal/StatCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Button } from "@/components/ui/Button";

export default function PelakuUsahaDashboard() {
  const headerList = headers();
  const userName = headerList.get("x-user-name") ?? "Pengguna";

  const myPermohonan = MOCK_PERMOHONAN.slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-gray-900">
            Selamat datang, {userName}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Ringkasan permohonan sertifikasi ISPO Anda.
          </p>
        </div>
        <Link href="/pelaku-usaha/permohonan/baru">
          <Button>+ Ajukan Permohonan</Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Permohonan" value="3" subtitle="Sepanjang masa" />
        <StatCard
          title="Sedang Diproses"
          value="2"
          subtitle="Dalam berbagai tahap"
          colorClass="text-accent"
        />
        <StatCard
          title="Sertifikat Aktif"
          value="1"
          subtitle="Berlaku hingga Des 2026"
          colorClass="text-green-600"
        />
        <StatCard
          title="Lahan Terdaftar"
          value="7"
          subtitle="Bidang lahan"
          colorClass="text-earth"
        />
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Permohonan Terkini</CardTitle>
            <Link href="/pelaku-usaha/permohonan" className="text-sm text-primary hover:underline">
              Lihat Semua →
            </Link>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50 text-left text-xs font-medium text-gray-500">
                <th className="px-6 py-3">ID Permohonan</th>
                <th className="px-6 py-3">Lokasi</th>
                <th className="px-6 py-3">Luas</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Tanggal</th>
              </tr>
            </thead>
            <tbody>
              {myPermohonan.map((p) => (
                <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-6 py-3 font-mono text-xs text-gray-700">{p.id}</td>
                  <td className="px-6 py-3 text-gray-600">{p.lokasi}</td>
                  <td className="px-6 py-3 text-gray-600">{p.luas}</td>
                  <td className="px-6 py-3">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="px-6 py-3 text-gray-500">{p.tanggal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
