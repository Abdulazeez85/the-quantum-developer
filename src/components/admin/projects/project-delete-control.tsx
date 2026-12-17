
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { deleteProjectAction } from "@/app/admin/(dashboard)/projects/actions";

type ProjectDeleteControlProps = {
  projectId: string;
  projectTitle: string;
};

export function ProjectDeleteControl({
  projectId,
  projectTitle,
}: ProjectDeleteControlProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  function deleteProject() {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${projectTitle}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    setMessage("");

    startTransition(async () => {
      const result = await deleteProjectAction({
        id: projectId,
      });

      setMessage(result.message);

      if (result.success) {
        router.refresh();
      }
    });
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <button
        type="button"
        onClick={deleteProject}
        disabled={isPending}
        className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950"
      >
        {isPending ? "Deleting..." : "Delete"}
      </button>

      {message && (
        <span
          role="status"
          className="text-right text-xs text-zinc-500"
        >
          {message}
        </span>
      )}
    </div>
  );
}
