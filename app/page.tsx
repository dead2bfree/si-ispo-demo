import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white">
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <span className="text-sm font-bold text-white">SI</span>
            </div>
            <div>
              <p className="text-xs text-gray-500">BPDP</p>
              <p className="text-sm font-semibold text-gray-900">SI-ISPO</p>
            </div>
          </div>
          <Link
            href="/login"
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-600 transition-colors"
          >
            Masuk Portal
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-8">
        <div className="text-center">
          <h1 className="font-heading text-4xl font-bold text-primary sm:text-5xl">
            Sistem Informasi ISPO
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Platform sertifikasi Indonesian Sustainable Palm Oil (ISPO) terintegrasi untuk
            seluruh pemangku kepentingan industri kelapa sawit Indonesia.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/login"
              className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white shadow hover:bg-primary-600 transition-colors"
            >
              Masuk ke Portal
            </Link>
            <Link
              href="/publik"
              className="rounded-md border border-primary px-6 py-3 text-sm font-semibold text-primary hover:bg-primary-50 transition-colors"
            >
              Lihat Sertifikat Publik
            </Link>
          </div>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PORTALS.map((p) => (
            <div
              key={p.title}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="text-2xl">{p.icon}</div>
              <h3 className="mt-3 font-heading text-lg font-semibold text-gray-900">{p.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{p.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="mt-20 border-t border-gray-200 bg-white py-8 text-center text-sm text-gray-500">
        <p>© 2024 BPDP — Badan Pengelola Dana Perkebunan Kelapa Sawit</p>
        <p className="mt-1 font-mono text-xs text-gray-400">SI-ISPO v1.0</p>
      </footer>
    </div>
  );
}

const PORTALS = [
  {
    icon: "🌿",
    title: "Pelaku Usaha",
    desc: "Ajukan dan pantau permohonan sertifikasi ISPO untuk perkebunan Anda.",
  },
  {
    icon: "🏛️",
    title: "Lembaga Sertifikasi",
    desc: "Kelola penugasan audit dan penerbitan sertifikat ISPO.",
  },
  {
    icon: "🔍",
    title: "Auditor",
    desc: "Akses jadwal audit lapangan dan unggah laporan hasil audit.",
  },
  {
    icon: "⚖️",
    title: "Komite ISPO",
    desc: "Sidang komite dan putusan akhir pemberian sertifikat.",
  },
  {
    icon: "⚙️",
    title: "Administrator",
    desc: "Manajemen pengguna, referensi data, dan konfigurasi sistem.",
  },
  {
    icon: "📋",
    title: "Portal Publik",
    desc: "Cari dan verifikasi sertifikat ISPO yang telah diterbitkan.",
  },
];
