import Link from "next/link";
import { headers } from "next/headers";
import { MOCK_PERMOHONAN, MOCK_USERS } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { StatCard } from "@/components/portal/StatCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Badge } from "@/components/ui/Badge";
import { ROLE_LABELS } from "@/lib/rbac-matrix";

export default function AdminDashboard() {
  const headerList = headers();
  const userName = headerList.get("x-user-name") ?? "Administrator";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900">
          Dasbor Administrator
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Selamat datang, {userName}. Ringkasan sistem SI-ISPO.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Pengguna" value="124" subtitle="Terdaftar" />
        <StatCard
          title="Permohonan Aktif"
          value="18"
          subtitle="Dalam proses"
          colorClass="text-accent"
        />
        <StatCard
          title="Sertifikat Aktif"
          value="1.247"
          subtitle="Berlaku"
          colorClass="text-green-600"
        />
        <StatCard
          title="LS Terdaftar"
          value="6"
          subtitle="Lembaga Sertifikasi"
          colorClass="text-blue-600"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Semua Permohonan</CardTitle>
              <Link href="/admin/permohonan" className="text-sm text-primary hover:underline">
                Lihat Semua →
              </Link>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50 text-left text-xs font-medium text-gray-500">
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Pemohon</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_PERMOHONAN.map((p) => (
                  <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-xs text-gray-700">{p.id}</td>
                    <td className="px-4 py-3 text-gray-800">{p.pemohon}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={p.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Pengguna Sistem</CardTitle>
              <Link href="/admin/pengguna" className="text-sm text-primary hover:underline">
                Kelola →
              </Link>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50 text-left text-xs font-medium text-gray-500">
                  <th className="px-4 py-3">Nama</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Peran</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_USERS.map((u) => (
                  <tr key={u.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{u.name}</td>
                    <td className="px-4 py-3 text-gray-600 text-xs">{u.email}</td>
                    <td className="px-4 py-3">
                      <Badge variant="neutral">{ROLE_LABELS[u.role]}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
