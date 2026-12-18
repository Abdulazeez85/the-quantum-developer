
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getMessageById,
  markMessageAsRead,
} from "@/lib/admin/messages/service";
import { MessageStatusControl } from "@/components/admin/messages/message-status-control";

export const instant = false;

type MessageDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

const statusStyles: Record<string, string> = {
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
    dateStyle: "full",
    timeStyle: "short",
  }).format(date);
}

export default async function MessageDetailPage({
  params,
}: MessageDetailPageProps) {
  const { id } = await params;

  const message = await getMessageById(id);

  if (!message) {
    notFound();
  }

  await markMessageAsRead(id);

  const currentStatus =
    message.status === "UNREAD" ? "READ" : message.status;

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8">
      <section>
        <Link
          href="/admin/messages"
          className="text-sm font-medium text-zinc-500 transition hover:text-zinc-950 dark:hover:text-white"
        >
          ← Back to messages
        </Link>

        <div className="mt-5">
          <p className="text-sm font-medium text-zinc-500">
            WORKSPACE / MESSAGES / DETAILS
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
            Message Details
          </h1>

          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Review and manage this portfolio enquiry.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-6 dark:border-zinc-800 sm:flex-row sm:items-start">
          <div>
            <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">
              {message.subject || "No subject"}
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              Received {formatDate(message.createdAt)}
            </p>
          </div>

          <span
            className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[currentStatus]}`}
          >
            {currentStatus.toLowerCase()}
          </span>
        </div>

        <div className="grid gap-6 border-b border-zinc-200 py-6 dark:border-zinc-800 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Sender
            </p>

            <p className="mt-2 font-medium text-zinc-950 dark:text-white">
              {message.name}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Email address
            </p>

            <a
              href={`mailto:${message.email}`}
              className="mt-2 inline-block font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              {message.email}
            </a>
          </div>
        </div>

        <div className="py-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Message
          </p>

          <div className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-zinc-700 dark:text-zinc-300">
            {message.message}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-zinc-200 pt-6 dark:border-zinc-800 sm:flex-row">
          <a
            href={`mailto:${message.email}?subject=${encodeURIComponent(
              `Re: ${message.subject || "Your portfolio enquiry"}`,
            )}`}
            className="inline-flex items-center justify-center rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400"
          >
            Reply by email
          </a>

          <Link
            href="/admin/messages"
            className="inline-flex items-center justify-center rounded-xl border border-zinc-200 px-5 py-3 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Back to inbox
          </Link>
        </div>

        <MessageStatusControl
  messageId={message.id}
  currentStatus={currentStatus}
/>
      </section>
    </div>
  );
}
