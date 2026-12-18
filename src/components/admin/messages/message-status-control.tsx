
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { updateMessageStatusAction } from "@/app/admin/(dashboard)/messages/actions";

type MessageStatus =
  | "UNREAD"
  | "READ"
  | "REPLIED"
  | "ARCHIVED";

type MessageStatusControlProps = {
  messageId: string;
  currentStatus: MessageStatus;
};

const statusOptions: {
  label: string;
  value: MessageStatus;
}[] = [
  { label: "Mark as unread", value: "UNREAD" },
  { label: "Mark as read", value: "READ" },
  { label: "Mark as replied", value: "REPLIED" },
  { label: "Archive", value: "ARCHIVED" },
];

export function MessageStatusControl({
  messageId,
  currentStatus,
}: MessageStatusControlProps) {
  const router = useRouter();

  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<string | null>(null);

  function handleStatusChange(status: MessageStatus) {
    if (status === currentStatus) return;

    setFeedback(null);

    startTransition(async () => {
      const result = await updateMessageStatusAction({
        id: messageId,
        status,
      });

      setFeedback(result.message);

      if (result.success) {
        router.refresh();
      }
    });
  }

  return (
    <div className="space-y-3 border-t border-zinc-200 pt-6 dark:border-zinc-800">
      <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
        Manage message
      </h3>

      <div className="flex flex-wrap gap-2">
        {statusOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            disabled={isPending || option.value === currentStatus}
            onClick={() => handleStatusChange(option.value)}
            className="rounded-xl border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:border-indigo-400 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-300 dark:hover:text-indigo-400"
          >
            {option.label}
          </button>
        ))}
      </div>

      {feedback && (
        <p
          role="status"
          aria-live="polite"
          className="text-sm text-zinc-500"
        >
          {feedback}
        </p>
      )}
    </div>
  );
}
