
import Link from "next/link";
import {
  BriefcaseBusiness,
  FolderKanban,
  MessageSquare,
  Plus,
  Settings,
  ExternalLink,
  Clock3,
} from "lucide-react";

import { getAdminDashboardData } from "@/lib/admin/dashboard";
import { StatCard } from "@/components/admin/stat-card";
import { LogoutButton } from "../logout-button";

import {
  ContactMessageStatus,
  ProjectStatus,
} from "@/generated/prisma/client";

export const instant = false;

const projectStatusStyles: Record<ProjectStatus, string> = {
  DRAFT: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  PUBLISHED: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  ARCHIVED: "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
};

const messageStatusStyles: Record<ContactMessageStatus, string> = {
  UNREAD: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  READ: "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
  REPLIED: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  ARCHIVED: "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export default async function AdminPage() {
  const { stats, recentProjects, recentMessages } =
    await getAdminDashboardData();

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      {/* Page introduction */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-zinc-500">
            OVERVIEW
          </p>

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
            Welcome back!
          </h2>

          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Here&apos;s what&apos;s happening with your portfolio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <ExternalLink size={16} />
            View Website
          </Link>

          <LogoutButton />
        </div>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
            Portfolio Statistics
          </h3>

          <p className="mt-1 text-sm text-zinc-500">
            Live data from your portfolio database.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard
            title="Total Projects"
            value={stats.totalProjects}
            description="All portfolio projects"
            icon={FolderKanban}
          />

          <StatCard
            title="Published Projects"
            value={stats.publishedProjects}
            description="Projects visible publicly"
            icon={BriefcaseBusiness}
          />

          <StatCard
            title="Draft Projects"
            value={stats.draftProjects}
            description="Projects not yet published"
            icon={Clock3}
          />

          <StatCard
            title="Unread Messages"
            value={stats.unreadMessages}
            description="Messages awaiting attention"
            icon={MessageSquare}
          />

          <StatCard
            title="Active Services"
            value={stats.activeServices}
            description="Currently enabled services"
            icon={Settings}
          />
        </div>
      </section>

      {/* Quick actions */}
      <section>
        <div className="mb-4">
          <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
            Quick Actions
          </h3>

          <p className="mt-1 text-sm text-zinc-500">
            Shortcuts to common administrative tasks.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/admin/projects"
            className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
          >
            <div className="rounded-lg bg-zinc-100 p-2.5 dark:bg-zinc-800">
              <Plus size={19} />
            </div>

            <div>
              <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                Manage Projects
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Add and manage portfolio projects
              </p>
            </div>
          </Link>

          <Link
            href="/admin/messages"
            className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
          >
            <div className="rounded-lg bg-zinc-100 p-2.5 dark:bg-zinc-800">
              <MessageSquare size={19} />
            </div>

            <div>
              <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                View Messages
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Review customer enquiries
              </p>
            </div>
          </Link>

          <Link
            href="/admin/settings"
            className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
          >
            <div className="rounded-lg bg-zinc-100 p-2.5 dark:bg-zinc-800">
              <Settings size={19} />
            </div>

            <div>
              <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                Site Settings
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Configure portfolio settings
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* Recent activity */}
      <section className="grid gap-6 xl:grid-cols-2">
        {/* Recent projects */}
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between border-b border-zinc-200 p-5 dark:border-zinc-800">
            <div>
              <h3 className="font-semibold text-zinc-950 dark:text-white">
                Recent Projects
              </h3>
              <p className="mt-1 text-xs text-zinc-500">
                Your latest project updates
              </p>
            </div>

            <Link
              href="/admin/projects"
              className="text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
            >
              View all
            </Link>
          </div>

          {recentProjects.length === 0 ? (
            <div className="p-8 text-center">
              <FolderKanban className="mx-auto text-zinc-400" size={28} />
              <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                No projects yet
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Your projects will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {recentProjects.map((project) => (
                <div
                  key={project.id}
                  className="flex items-center justify-between gap-4 p-5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-zinc-950 dark:text-white">
                      {project.title}
                    </p>

                    <p className="mt-1 text-xs text-zinc-500">
                      Updated {formatDate(project.updatedAt)}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${projectStatusStyles[project.status]}`}
                    >
                      {project.status.toLowerCase()}
                    </span>

                    {project.featured && (
                      <span className="text-xs text-amber-600 dark:text-amber-400">
                        Featured
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent messages */}
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between border-b border-zinc-200 p-5 dark:border-zinc-800">
            <div>
              <h3 className="font-semibold text-zinc-950 dark:text-white">
                Recent Messages
              </h3>
              <p className="mt-1 text-xs text-zinc-500">
                Latest contact form submissions
              </p>
            </div>

            <Link
              href="/admin/messages"
              className="text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
            >
              View all
            </Link>
          </div>

          {recentMessages.length === 0 ? (
            <div className="p-8 text-center">
              <MessageSquare className="mx-auto text-zinc-400" size={28} />
              <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                No messages yet
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                New enquiries will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {recentMessages.map((message) => (
                <div
                  key={message.id}
                  className="flex items-center justify-between gap-4 p-5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-zinc-950 dark:text-white">
                      {message.name}
                    </p>

                    <p className="mt-1 truncate text-xs text-zinc-500">
                      {message.subject || "No subject"}
                    </p>

                    <p className="mt-1 truncate text-xs text-zinc-400">
                      {message.email}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${messageStatusStyles[message.status]}`}
                    >
                      {message.status.toLowerCase()}
                    </span>

                    <span className="text-xs text-zinc-500">
                      {formatDate(message.createdAt)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
