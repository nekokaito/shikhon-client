"use client";

import { useState, type ReactNode } from "react";
import Sidebar from "./Sidebar";
import DashboardHeader from "./DashboardHeader";

export default function DashboardShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar open={open} onClose={() => setOpen(false)} />

      <div className="min-w-0 flex-1">
        <DashboardHeader onMenuClick={() => setOpen(true)} />

        <main className="p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
