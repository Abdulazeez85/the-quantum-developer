
"use client";

import { useState, useTransition } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

import { deleteServiceAction } from "@/app/admin/(dashboard)/services/actions";

type ServiceDeleteControlProps = {
  serviceId: string;
  serviceTitle: string;
};

export function ServiceDeleteControl({
  serviceId,
  serviceTitle,
}: ServiceDeleteControlProps) {
  const router = useRouter();

  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${serviceTitle}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    setMessage("");

    startTransition(async () => {
      try {
        const result = await deleteServiceAction({
          id: serviceId,
        });

        setMessage(result.message);

        if (result.success) {
          router.refresh();
        }
      } catch {
        setMessage("Unable to delete this service. Please try again.");
      }
    });
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleDelete}
        disabled={isPending}
        className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30"
      >
        {isPending ? (
          <Loader2 className="size-3 animate-spin" />
        ) : (
          <Trash2 className="size-3" />
        )}
        Delete
      </button>

      {message && (
        <p role="status" className="mt-1 text-xs text-zinc-500">
          {message}
        </p>
      )}
    </div>
  );
}
