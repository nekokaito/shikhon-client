"use client";

import { Menu } from "lucide-react";
import useAuth from "@/hooks/useAuth";

type Props = {
  onMenuClick: () => void;
};

export default function DashboardHeader({ onMenuClick }: Props) {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b bg-white px-5 md:px-8">
      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Open sidebar"
          onClick={onMenuClick}
          className="lg:hidden"
        >
          <Menu size={24} />
        </button>

        <h2 className="text-lg font-semibold">Dashboard</h2>
      </div>

      {/* User Profile */}
      <div className="flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-full bg-violet-100 font-semibold text-primary">
          {user.name.charAt(0).toUpperCase()}
        </div>

        <div className="hidden sm:block">
          <p className="text-sm font-medium">{user.name}</p>

          <p className="text-xs capitalize text-slate-500">{user.role}</p>
        </div>
      </div>
    </header>
  );
}
