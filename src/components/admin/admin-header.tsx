
"use client";

import { usePathname } from "next/navigation";
import { Bell, Menu } from "lucide-react";

const pageTitles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/projects": "Projects",
  "/admin/messages": "Messages",
  "/admin/services": "Services",
  "/admin/settings": "Settings",
};

type AdminHeaderProps = {
  userName: string;
  onMenuClick?: () => void;
};

export function AdminHeader({
  userName,
  onMenuClick,
}: AdminHeaderProps) {
  const pathname = usePathname();

  const currentTitle =
    pageTitles[pathname] ??
    Object.entries(pageTitles).find(
      ([path]) => path !== "/admin" && pathname.startsWith(`${path}/`),
    )?.[1] ??
    "Admin";

  const initials = userName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="flex h-20 items-center justify-between border-b border-zinc-200 bg-white px-4 sm:px-6 lg:px-8 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-zinc-600 hover:bg-zinc-100 lg:hidden dark:text-zinc-400 dark:hover:bg-zinc-900"
        >
          <Menu size={21} />
        </button>

        <div>
          <h1 className="text-lg font-semibold text-zinc-950 dark:text-white">
            {currentTitle}
          </h1>

          <p className="hidden text-xs text-zinc-500 sm:block">
            Manage your portfolio workspace
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="rounded-full p-2 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:hover:bg-zinc-900 dark:hover:text-white"
        >
          <Bell size={19} />
        </button>

        <div className="flex items-center gap-3 border-l border-zinc-200 pl-3 dark:border-zinc-800">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-medium text-zinc-950 dark:text-white">
              {userName}
            </p>
            <p className="text-xs text-zinc-500">Administrator</p>
          </div>

          <div className="flex size-10 items-center justify-center rounded-full bg-zinc-950 text-sm font-semibold text-white dark:bg-white dark:text-zinc-950">
            {initials || "AD"}
          </div>
        </div>
      </div>
    </header>
  );
}
