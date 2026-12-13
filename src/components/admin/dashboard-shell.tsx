
"use client";

import { useState } from "react";
import { AdminSidebar } from "./admin-sidebar";
import { AdminHeader } from "./admin-header";
import { MobileNavigation } from "./mobile-navigation";

type DashboardShellProps = {
  children: React.ReactNode;
  userName: string;
};

export function DashboardShell({
  children,
  userName,
}: DashboardShellProps) {
  const [isMobileNavigationOpen, setIsMobileNavigationOpen] =
    useState(false);

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="fixed inset-y-0 left-0 z-30 hidden lg:block">
        <AdminSidebar />
      </div>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <AdminHeader
          userName={userName}
          onMenuClick={() => setIsMobileNavigationOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>

      <MobileNavigation
        isOpen={isMobileNavigationOpen}
        onClose={() => setIsMobileNavigationOpen(false)}
      />
    </div>
  );
}
