
import Link from "next/link";

import { getProjects } from "@/lib/admin/projects/service";

import { ProjectStatus } from "@/generated/prisma/enums";

export const instant = false;
import { ProjectStatusControl } from "@/components/admin/projects/project-status-control";
import { ProjectDisplayControls } from "@/components/admin/projects/project-display-controls";
import { ProjectDeleteControl } from "@/components/admin/projects/project-delete-control";

type ProjectsPageProps = {
    searchParams: Promise<{
    search?: string;
    status?: string;
    page?: string;
  }>;
};

const statuses = ["ALL", "DRAFT", "PUBLISHED", "ARCHIVED"] as const;

const statusStyles: Record<ProjectStatus, string> = {
  DRAFT:
    "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  PUBLISHED:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  ARCHIVED:
    "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function buildPageUrl(
  page: number,
  search: string,
  status: string,
) {
  const params = new URLSearchParams();

  if (search) params.set("search", search);
  if (status !== "ALL") params.set("status", status);
  params.set("page", String(page));

  return `/admin/projects?${params.toString()}`;
}

export default async function ProjectsPage({
  searchParams,
}: ProjectsPageProps) {
  const params = await searchParams;

  const search = typeof params.search === "string"
    ? params.search.trim()
    : "";

  const requestedStatus = params.status?.toUpperCase() ?? "ALL";

  const status = statuses.includes(
    requestedStatus as (typeof statuses)[number],
  )
    ? (requestedStatus as (typeof statuses)[number])
    : "ALL";

  const requestedPage = Number(params.page);
  const page =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;

  const result = await getProjects({
    search,
    status,
    page,
    pageSize: 10,
  });

  const { projects, total, totalPages } = result;

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-zinc-500">
            WORKSPACE / PROJECTS
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
            Projects
          </h1>

          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Manage your portfolio projects, publication status and featured work.
          </p>
        </div>

        <Link
          href="/admin/projects/new"
          className="inline-flex items-center justify-center rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
        >
          + Add New Project
        </Link>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-zinc-950 dark:text-white">
              All Projects
            </h2>

            <p className="mt-1 text-sm text-zinc-500">
              {total} {total === 1 ? "project" : "projects"} found
            </p>
          </div>
        </div>

        <form
          action="/admin/projects"
          method="GET"
          className="mb-6 flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="search"
            name="search"
            defaultValue={search}
            placeholder="Search projects by title, slug or summary..."
            className="min-w-0 flex-1 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-950 outline-none transition focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
          />

          <select
            name="status"
            defaultValue={status}
            className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700 outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
          >
            <option value="ALL">All statuses</option>
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
            <option value="ARCHIVED">Archived</option>
          </select>

          <button
            type="submit"
            className="rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Apply Filters
          </button>
        </form>

        {projects.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-300 px-6 py-16 text-center dark:border-zinc-700">
            <h3 className="font-semibold text-zinc-900 dark:text-white">
              No projects found
            </h3>

            <p className="mt-2 text-sm text-zinc-500">
              Try changing your search or status filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead>
                <tr className="border-b border-zinc-200 text-xs uppercase tracking-wider text-zinc-500 dark:border-zinc-800">
                  <th className="px-4 py-4 font-semibold">Project</th>
                  <th className="px-4 py-4 font-semibold">Categories</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
<th className="px-4 py-4 font-semibold">
  Display Settings
</th>                  <th className="px-4 py-4 font-semibold">Last Updated</th>
<th className="px-4 py-4 text-right font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {projects.map((project) => (
                  <tr key={project.id}>
                    <td className="px-4 py-5">
                      <p className="font-medium text-zinc-950 dark:text-white">
                        {project.title}
                      </p>

                      <p className="mt-1 text-xs text-zinc-500">
                        /{project.slug}
                      </p>
                    </td>

                    <td className="px-4 py-5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.categories.length > 0 ? (
                          project.categories.map(({ category }) => (
                            <span
                              key={category.id}
                              className="rounded-md bg-zinc-100 px-2 py-1 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                            >
                              {category.name}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-zinc-400">
                            No category
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-4 py-5">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[project.status]}`}
                      >
                        {project.status.toLowerCase()}
                      </span>
                    </td>

                    <td className="px-4 py-5">
  <ProjectDisplayControls
    projectId={project.id}
    featured={project.featured}
    sortOrder={project.sortOrder}
  />
</td>

                    <td className="px-4 py-5 text-sm text-zinc-500">
                      {formatDate(project.updatedAt)}
                    </td>

                    <td className="px-4 py-5">
  <div className="flex flex-col items-end gap-3">
    <Link
      href={`/admin/projects/${project.id}/edit`}
      className="text-sm font-semibold text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
    >
      Edit
    </Link>

    <ProjectStatusControl
      projectId={project.id}
      status={project.status}
    />

    <ProjectDeleteControl
  projectId={project.id}
  projectTitle={project.title}
/>
  </div>
</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-zinc-200 pt-5 dark:border-zinc-800 sm:flex-row sm:items-center">
            <p className="text-sm text-zinc-500">
              Page {result.page} of {totalPages}
            </p>

            <div className="flex items-center gap-2">
              {result.page > 1 && (
                <Link
                  href={buildPageUrl(result.page - 1, search, status)}
                  className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  Previous
                </Link>
              )}

              {result.page < totalPages && (
                <Link
                  href={buildPageUrl(result.page + 1, search, status)}
                  className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  Next
                </Link>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
