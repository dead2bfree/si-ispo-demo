"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message ?? "Email atau kata sandi salah.");
        return;
      }

      router.push(redirect ?? data.defaultPortal ?? "/");
    } catch {
      setError("Terjadi kesalahan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
            <span className="text-lg font-bold text-white">SI</span>
          </div>
          <h1 className="mt-4 font-heading text-2xl font-bold text-gray-900">Masuk SI-ISPO</h1>
          <p className="mt-1 text-sm text-gray-500">
            Sistem Informasi Indonesian Sustainable Palm Oil
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              id="email"
              label="Email"
              type="email"
              placeholder="nama@perusahaan.co.id"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
            <Input
              id="password"
              label="Kata Sandi"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />

            {error && (
              <p className="rounded-md bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Memuat..." : "Masuk"}
            </Button>
          </form>

          <div className="mt-4 border-t border-gray-100 pt-4">
            <p className="text-xs text-gray-400 font-medium mb-2">Akun demo:</p>
            <div className="space-y-1 text-xs text-gray-500">
              <p><span className="font-mono">budi@perusahaan.co.id</span> — Pelaku Usaha</p>
              <p><span className="font-mono">siti@lspo.co.id</span> — Lembaga Sertifikasi</p>
              <p><span className="font-mono">ahmad@auditor.co.id</span> — Auditor</p>
              <p><span className="font-mono">hendra@komite.go.id</span> — Komite ISPO</p>
              <p><span className="font-mono">admin@bpdp.go.id</span> — Administrator</p>
              <p className="mt-1 text-gray-400">Kata sandi semua akun: <span className="font-mono">password123</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
