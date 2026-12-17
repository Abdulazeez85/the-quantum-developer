
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { updateProjectStatusAction } from "@/app/admin/(dashboard)/projects/actions";

type ProjectStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

type ProjectStatusControlProps = {
  projectId: string;
  status: ProjectStatus;
};

export function ProjectStatusControl({
  projectId,
  status,
}: ProjectStatusControlProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  function updateStatus(nextStatus: ProjectStatus) {
    const labels: Record<ProjectStatus, string> = {
      DRAFT: "move this project to drafts",
      PUBLISHED: "publish this project",
      ARCHIVED: "archive this project",
    };

    const confirmed = window.confirm(
      `Are you sure you want to ${labels[nextStatus]}?`,
    );

    if (!confirmed) return;

    setMessage("");

    startTransition(async () => {
      const result = await updateProjectStatusAction({
        id: projectId,
        status: nextStatus,
      });

      setMessage(result.message);

      if (result.success) {
        router.refresh();
      }
    });
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      {status === "DRAFT" && (
        <button
          type="button"
          disabled={isPending}
          onClick={() => updateStatus("PUBLISHED")}
          className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? "Updating..." : "Publish"}
        </button>
      )}

      {status === "PUBLISHED" && (
        <>
          <button
            type="button"
            disabled={isPending}
            onClick={() => updateStatus("DRAFT")}
            className="rounded-lg border border-zinc-200 px-3 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Unpublish
          </button>

          <button
            type="button"
            disabled={isPending}
            onClick={() => updateStatus("ARCHIVED")}
            className="rounded-lg bg-amber-600 px-3 py-2 text-xs font-semibold text-white hover:bg-amber-700 disabled:opacity-50"
          >
            Archive
          </button>
        </>
      )}

      {status === "ARCHIVED" && (
        <button
          type="button"
          disabled={isPending}
          onClick={() => updateStatus("DRAFT")}
          className="rounded-lg border border-zinc-200 px-3 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-300"
        >
          Restore to Draft
        </button>
      )}

      {message && (
        <span
          role="status"
          className="w-full text-right text-xs text-zinc-500"
        >
          {message}
        </span>
      )}
    </div>
  );
}
