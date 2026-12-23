"use client";

import { useState, type ReactNode } from "react";
import Sidebar from "./Sidebar";
import DashboardHeader from "./DashboardHeader";

export default function DashboardShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-dvh bg-violet-50/60">
      <Sidebar open={open} onClose={() => setOpen(false)} />

      <div className="min-w-0 flex-1">
        <DashboardHeader onMenuClick={() => setOpen(true)} />

        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-10 lg:py-9">
          {children}
        </main>
      </div>
    </div>
  );
}
