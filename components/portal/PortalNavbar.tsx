"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { PORTAL_LABELS, ROLE_LABELS, type RouteGroup, type Role } from "@/lib/rbac-matrix";

interface PortalNavbarProps {
  portalGroup: RouteGroup;
  userName?: string;
  userRole?: Role;
}

export function PortalNavbar({ portalGroup, userName, userRole }: PortalNavbarProps) {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-white">SI</span>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 leading-none">SI-ISPO</p>
            <p className="text-sm font-semibold text-gray-900 leading-tight">
              {PORTAL_LABELS[portalGroup]}
            </p>
          </div>
        </div>

        {userName && userRole && (
          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-gray-900">{userName}</p>
              <p className="text-xs text-gray-500">{ROLE_LABELS[userRole]}</p>
            </div>
            <button
              onClick={handleLogout}
              className="rounded-md border border-gray-200 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Keluar
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
