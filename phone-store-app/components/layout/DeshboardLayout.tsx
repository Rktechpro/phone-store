"use client";

import { ReactNode, useState } from "react";
import { Header } from "./Header";
import Sidebar from "./Sidebar";

interface DashboardLayoutProps {
  children: ReactNode;
  role: "Admin" | "Vandor";
}

export default function DashboardLayout({
  children,
  role,
}: DashboardLayoutProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar role={role} open={open} onClose={() => setOpen(false)} />

      <div className="lg:ml-64">
        <Header role={role} onMenuClick={() => setOpen(true)} />

        <main className="min-h-screen p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
