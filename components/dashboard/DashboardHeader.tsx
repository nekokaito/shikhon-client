"use client";

import { LayoutDashboard, Menu, UserRound } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import useAuth from "@/hooks/useAuth";

type Props = {
  onMenuClick: () => void;
};

export default function DashboardHeader({ onMenuClick }: Props) {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-violet-100 bg-white px-4 sm:px-6 lg:h-18 lg:px-10">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          aria-label="Open sidebar"
          onClick={onMenuClick}
          className="grid size-10 shrink-0 place-items-center rounded-xl text-primary hover:bg-violet-50 lg:hidden"
        >
          <Menu size={24} />
        </button>

        <LayoutDashboard
          aria-hidden="true"
          className="hidden size-5 text-primary lg:block"
        />
        <h2 className="font-heading text-lg font-bold">Dashboard</h2>
      </div>

      {/* User Profile */}
      <div className="flex min-w-0 items-center gap-3">
        <Avatar key={user.avatar_url} size="lg">
          {user.avatar_url && (
            <AvatarImage src={user.avatar_url} alt="Profile photo" />
          )}
          <AvatarFallback
            className="bg-violet-100 text-primary"
            role="img"
            aria-label="Profile"
          >
            <UserRound aria-hidden="true" className="size-5" />
          </AvatarFallback>
        </Avatar>

        <div className="hidden min-w-0 sm:block">
          <p className="truncate text-sm font-bold">{user.name}</p>

          <p className="text-xs capitalize text-slate-500">{user.role}</p>
        </div>
      </div>
    </header>
  );
}
