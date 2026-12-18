
import Link from "next/link";

import { getMessages } from "@/lib/admin/messages/service";
import { ContactMessageStatus } from "@/generated/prisma/enums";

export const instant = false;

type MessagesPageProps = {
  searchParams: Promise<{
    search?: string;
    status?: string;
    page?: string;
  }>;
};

const statuses = [
  "ALL",
  "UNREAD",
  "READ",
  "REPLIED",
  "ARCHIVED",
] as const;

const statusStyles: Record<ContactMessageStatus, string> = {
  UNREAD:
    "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300",
  READ:
    "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
  REPLIED:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  ARCHIVED:
    "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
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

  return `/admin/messages?${params.toString()}`;
}

export default async function MessagesPage({
  searchParams,
}: MessagesPageProps) {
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

  const result = await getMessages({
    search,
    status:
      status === "ALL"
        ? "ALL"
        : (status as ContactMessageStatus),
    page,
    pageSize: 10,
  });

  const { messages, total, totalPages } = result;

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      <section>
        <p className="text-sm font-medium text-zinc-500">
          WORKSPACE / MESSAGES
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
          Messages
        </h1>

        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Manage enquiries and messages submitted through your portfolio.
        </p>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-5">
          <h2 className="font-semibold text-zinc-950 dark:text-white">
            Inbox
          </h2>

          <p className="mt-1 text-sm text-zinc-500">
            {total} {total === 1 ? "message" : "messages"} found
          </p>
        </div>

        <form
          action="/admin/messages"
          method="GET"
          className="mb-6 flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="search"
            name="search"
            defaultValue={search}
            placeholder="Search messages..."
            className="min-w-0 flex-1 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-950 outline-none transition focus:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
          />

          <select
            name="status"
            defaultValue={status}
            className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700 outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
          >
            <option value="ALL">All statuses</option>
            <option value="UNREAD">Unread</option>
            <option value="READ">Read</option>
            <option value="REPLIED">Replied</option>
            <option value="ARCHIVED">Archived</option>
          </select>

          <button
            type="submit"
            className="rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Apply Filters
          </button>
        </form>

        {messages.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-300 px-6 py-16 text-center dark:border-zinc-700">
            <h3 className="font-semibold text-zinc-900 dark:text-white">
              No messages found
            </h3>

            <p className="mt-2 text-sm text-zinc-500">
              New portfolio enquiries will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead>
                <tr className="border-b border-zinc-200 text-xs uppercase tracking-wider text-zinc-500 dark:border-zinc-800">
                  <th className="px-4 py-4 font-semibold">Sender</th>
                  <th className="px-4 py-4 font-semibold">Subject</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                  <th className="px-4 py-4 font-semibold">Date Received</th>
                  <th className="px-4 py-4 text-right font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {messages.map((message) => (
                  <tr key={message.id}>
                    <td className="px-4 py-5">
                      <p className="font-medium text-zinc-950 dark:text-white">
                        {message.name}
                      </p>

                      <p className="mt-1 text-xs text-zinc-500">
                        {message.email}
                      </p>
                    </td>

                    <td className="px-4 py-5">
                      <p className="max-w-xs truncate text-sm text-zinc-700 dark:text-zinc-300">
                        {message.subject || "No subject"}
                      </p>
                    </td>

                    <td className="px-4 py-5">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[message.status]}`}
                      >
                        {message.status.toLowerCase()}
                      </span>
                    </td>

                    <td className="px-4 py-5 text-sm text-zinc-500">
                      {formatDate(message.createdAt)}
                    </td>

                    <td className="px-4 py-5 text-right">
                      <Link
                        href={`/admin/messages/${message.id}`}
                        className="text-sm font-semibold text-zinc-700 hover:text-indigo-600 dark:text-zinc-300 dark:hover:text-indigo-400"
                      >
                        View message
                      </Link>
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
