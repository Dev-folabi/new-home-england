"use client";

import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { DashboardTopBar } from "@/components/layout/DashboardTopBar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-warm-white">
      <div className="flex">
        <DashboardSidebar />
        <div className="flex-1 ml-64">
          <DashboardTopBar title="Dashboard" />
          <main className="p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
