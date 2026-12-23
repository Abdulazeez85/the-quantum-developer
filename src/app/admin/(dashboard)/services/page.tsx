
import Link from "next/link";

import { getServices } from "@/lib/admin/services/service";

import { ServiceStatusControl } from "@/components/admin/services/service-status-control";
import { ServiceDeleteControl } from "@/components/admin/services/service-delete-control";
import { ServiceOrderControl } from "@/components/admin/services/service-order-control";

export const instant = false;

type ServicesPageProps = {
  searchParams: Promise<{
    search?: string;
    status?: string;
    page?: string;
  }>;
};

const statuses = ["ALL", "ACTIVE", "INACTIVE"] as const;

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

  return `/admin/services?${params.toString()}`;
}

export default async function ServicesPage({
  searchParams,
}: ServicesPageProps) {
  const params = await searchParams;

  const search =
    typeof params.search === "string"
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

  const result = await getServices({
    search,
    status,
    page,
    pageSize: 10,
  });

  const { services, total, totalPages } = result;

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-zinc-500">
            WORKSPACE / SERVICES
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
            Services
          </h1>

          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Manage the services displayed on your public portfolio.
          </p>
        </div>

        <Link
          href="/admin/services/new"
          className="inline-flex items-center justify-center rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
        >
          + Add New Service
        </Link>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-zinc-950 dark:text-white">
              All Services
            </h2>

            <p className="mt-1 text-sm text-zinc-500">
              {total} {total === 1 ? "service" : "services"} found
            </p>
          </div>
        </div>

        <form
          action="/admin/services"
          method="GET"
          className="mb-6 flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="search"
            name="search"
            defaultValue={search}
            placeholder="Search services by title, slug or description..."
            className="min-w-0 flex-1 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-950 outline-none transition focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
          />

          <select
            name="status"
            defaultValue={status}
            className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700 outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
          >
            <option value="ALL">All statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>

          <button
            type="submit"
            className="rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Apply Filters
          </button>
        </form>

        {services.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-300 px-6 py-16 text-center dark:border-zinc-700">
            <h3 className="font-semibold text-zinc-900 dark:text-white">
              No services found
            </h3>

            <p className="mt-2 text-sm text-zinc-500">
              Try changing your search or status filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead>
                <tr className="border-b border-zinc-200 text-xs uppercase tracking-wider text-zinc-500 dark:border-zinc-800">
                  <th className="px-4 py-4 font-semibold">Service</th>
                  <th className="px-4 py-4 font-semibold">Icon</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                  <th className="px-4 py-4 font-semibold">
                    Display Order
                  </th>
                  <th className="px-4 py-4 font-semibold">
                    Last Updated
                  </th>
                  <th className="px-4 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {services.map((service) => (
                  <tr key={service.id}>
                    <td className="px-4 py-5">
                      <p className="font-medium text-zinc-950 dark:text-white">
                        {service.title}
                      </p>

                      <p className="mt-1 text-xs text-zinc-500">
                        /{service.slug}
                      </p>
                    </td>

                    <td className="px-4 py-5">
                      <span className="rounded-md bg-zinc-100 px-2 py-1 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                        {service.icon ?? "Default"}
                      </span>
                    </td>

                    <td className="px-4 py-5">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                          service.isActive
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                            : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                        }`}
                      >
                        {service.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="px-4 py-5">
                      <ServiceOrderControl
                        serviceId={service.id}
                        sortOrder={service.sortOrder}
                      />
                    </td>

                    <td className="px-4 py-5 text-sm text-zinc-500">
                      {formatDate(service.updatedAt)}
                    </td>

                    <td className="px-4 py-5">
                      <div className="flex flex-col items-end gap-3">
                        <Link
                          href={`/admin/services/${service.id}/edit`}
                          className="text-sm font-semibold text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                        >
                          Edit
                        </Link>

                        <ServiceStatusControl
                          serviceId={service.id}
                          isActive={service.isActive}
                        />

                        <ServiceDeleteControl
                          serviceId={service.id}
                          serviceTitle={service.title}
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
                  href={buildPageUrl(
                    result.page - 1,
                    search,
                    status,
                  )}
                  className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  Previous
                </Link>
              )}

              {result.page < totalPages && (
                <Link
                  href={buildPageUrl(
                    result.page + 1,
                    search,
                    status,
                  )}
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
