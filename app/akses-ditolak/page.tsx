"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ROLE_LABELS, type Role } from "@/lib/rbac-matrix";

export default function AksesDitolakPage() {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") as Role | null;
  const target = searchParams.get("target");

  const roleLabel = role ? ROLE_LABELS[role] : "Anda";

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-danger/10">
          <span className="text-3xl">🚫</span>
        </div>
        <h1 className="mt-6 font-heading text-2xl font-bold text-gray-900">Akses Ditolak</h1>
        <p className="mt-3 text-sm text-gray-600">
          Peran <strong>{roleLabel}</strong> tidak memiliki izin untuk mengakses{" "}
          <span className="font-mono text-xs text-gray-500">{target ?? "halaman ini"}</span>.
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Hubungi Administrator jika Anda yakin seharusnya memiliki akses.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/"
            className="rounded-md border border-gray-200 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 transition-colors"
          >
            ← Beranda
          </Link>
          <Link
            href="/login"
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-600 transition-colors"
          >
            Masuk dengan Akun Lain
          </Link>
        </div>
      </div>
    </div>
  );
}
