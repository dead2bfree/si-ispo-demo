import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SI-ISPO — Sistem Informasi Indonesian Sustainable Palm Oil",
  description:
    "Portal resmi sertifikasi ISPO yang dikelola oleh BPDP (Badan Pengelola Dana Perkebunan).",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
