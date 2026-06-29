import type { Role } from "./rbac-matrix";

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  password: string;
}

export const MOCK_USERS: MockUser[] = [
  {
    id: "usr-001",
    name: "Budi Santoso",
    email: "budi@perusahaan.co.id",
    role: "pelaku_usaha",
    password: "password123",
  },
  {
    id: "usr-002",
    name: "Siti Rahayu",
    email: "siti@lspo.co.id",
    role: "lembaga_sertifikasi",
    password: "password123",
  },
  {
    id: "usr-003",
    name: "Ahmad Fauzi",
    email: "ahmad@auditor.co.id",
    role: "auditor",
    password: "password123",
  },
  {
    id: "usr-004",
    name: "Dr. Hendra Wijaya",
    email: "hendra@komite.go.id",
    role: "komite",
    password: "password123",
  },
  {
    id: "usr-005",
    name: "Admin BPDP",
    email: "admin@bpdp.go.id",
    role: "admin",
    password: "password123",
  },
];

export const MOCK_PERMOHONAN = [
  {
    id: "ISPO-2024-001",
    pemohon: "PT. Sawit Makmur Jaya",
    status: "Verifikasi Dokumen",
    tanggal: "2024-01-15",
    luas: "5.240 Ha",
    lokasi: "Kalimantan Tengah",
  },
  {
    id: "ISPO-2024-002",
    pemohon: "CV. Kebun Lestari",
    status: "Penjadwalan Audit",
    tanggal: "2024-02-03",
    luas: "1.800 Ha",
    lokasi: "Sumatera Selatan",
  },
  {
    id: "ISPO-2024-003",
    pemohon: "PT. Hijau Nusantara",
    status: "Audit Lapangan",
    tanggal: "2024-02-20",
    luas: "3.500 Ha",
    lokasi: "Riau",
  },
  {
    id: "ISPO-2023-087",
    pemohon: "PT. Agro Berkah Mandiri",
    status: "Sertifikat Diterbitkan",
    tanggal: "2023-11-10",
    luas: "7.100 Ha",
    lokasi: "Kalimantan Barat",
  },
];

export const MOCK_SERTIFIKAT = [
  {
    nomor: "ISPO-CERT-2023-0087",
    pemegang: "PT. Agro Berkah Mandiri",
    terbit: "2023-12-01",
    berlaku: "2026-12-01",
    status: "Aktif",
    luas: "7.100 Ha",
  },
  {
    nomor: "ISPO-CERT-2022-0043",
    pemegang: "PT. Sawit Hijau Abadi",
    terbit: "2022-08-15",
    berlaku: "2025-08-15",
    status: "Aktif",
    luas: "4.320 Ha",
  },
];

export const STATUS_COLORS: Record<string, string> = {
  "Verifikasi Dokumen": "bg-accent/10 text-accent-500",
  "Penjadwalan Audit": "bg-primary/10 text-primary-600",
  "Audit Lapangan": "bg-blue-100 text-blue-700",
  "Sidang Komite": "bg-purple-100 text-purple-700",
  "Sertifikat Diterbitkan": "bg-green-100 text-green-700",
  "Ditolak": "bg-danger/10 text-danger",
  "Aktif": "bg-green-100 text-green-700",
  "Kadaluarsa": "bg-gray-100 text-gray-600",
};
