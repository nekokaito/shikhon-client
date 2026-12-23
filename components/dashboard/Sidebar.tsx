"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { GraduationCap, LogOut, ArrowLeft, X } from "lucide-react";

import useAuth from "@/hooks/useAuth";
import { dashboardLinks } from "@/lib/dashboard";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function Sidebar({ open, onClose }: Props) {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  if (!user) return null;

  const links = dashboardLinks[user.role];

  function handleLogout() {
    logout();
    router.replace("/login");
  }

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/35 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 h-dvh w-64 max-w-[85vw] shrink-0 flex-col border-r border-violet-100 bg-white lg:sticky lg:top-0 lg:flex ${
          open ? "flex" : "hidden"
        }`}
      >
        {/* Logo */}
        <div className="flex h-18 shrink-0 items-center justify-between px-5">
          <Link
            href="/"
            className="flex items-center gap-2 font-heading text-2xl font-bold tracking-tight text-foreground"
          >
            <span className="grid size-9 place-items-center rounded-xl bg-primary text-white">
              <GraduationCap aria-hidden="true" size={21} />
            </span>
            shikhon.
          </Link>

          <button
            type="button"
            aria-label="Close sidebar"
            className="grid size-9 place-items-center rounded-lg text-slate-600 hover:bg-violet-50 lg:hidden"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Dashboard navigation"
          className="flex-1 space-y-1 overflow-y-auto px-3 pt-3"
        >
          {links.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
                  active
                    ? "bg-violet-100 font-bold text-primary"
                    : "text-slate-600 hover:bg-violet-50 hover:text-primary"
                }`}
              >
                <link.icon size={19} />
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Navigation */}
        <div className="space-y-1 border-t border-violet-100 p-3">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-600 hover:bg-violet-50 hover:text-primary"
          >
            <ArrowLeft size={19} />
            Back to home
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-600 hover:bg-red-50"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
