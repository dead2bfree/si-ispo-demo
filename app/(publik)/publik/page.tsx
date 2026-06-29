import Link from "next/link";
import { MOCK_SERTIFIKAT } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";

export default function PublikPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-gray-900">Portal Publik SI-ISPO</h1>
        <p className="mt-1 text-sm text-gray-500">
          Cari dan verifikasi sertifikat ISPO yang telah diterbitkan secara resmi.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-gray-200 bg-white p-5 text-center shadow-sm">
          <p className="text-3xl font-bold text-primary">1.247</p>
          <p className="mt-1 text-sm text-gray-500">Sertifikat Aktif</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-5 text-center shadow-sm">
          <p className="text-3xl font-bold text-accent">3.2 Juta</p>
          <p className="mt-1 text-sm text-gray-500">Hektar Bersertifikat</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-5 text-center shadow-sm">
          <p className="text-3xl font-bold text-primary">28</p>
          <p className="mt-1 text-sm text-gray-500">Provinsi Tercakup</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Sertifikat Terbaru</CardTitle>
            <Link
              href="/publik/sertifikat"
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
                <th className="px-6 py-3">Nomor Sertifikat</th>
                <th className="px-6 py-3">Pemegang</th>
                <th className="px-6 py-3">Berlaku s/d</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_SERTIFIKAT.map((s) => (
                <tr key={s.nomor} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="px-6 py-3 font-mono text-xs text-gray-700">{s.nomor}</td>
                  <td className="px-6 py-3 font-medium text-gray-900">{s.pemegang}</td>
                  <td className="px-6 py-3 text-gray-600">{s.berlaku}</td>
                  <td className="px-6 py-3">
                    <StatusBadge status={s.status} />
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
