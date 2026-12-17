"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import {
  updateProjectFeaturedAction,
  updateProjectOrderAction,
} from "@/app/admin/(dashboard)/projects/actions";

type ProjectDisplayControlsProps = {
  projectId: string;
  featured: boolean;
  sortOrder: number;
};

export function ProjectDisplayControls({
  projectId,
  featured,
  sortOrder,
}: ProjectDisplayControlsProps) {
  const router = useRouter();

  const [isPending, startTransition] = useTransition();
  const [order, setOrder] = useState(String(sortOrder));
  const [message, setMessage] = useState("");


  function toggleFeatured() {
    setMessage("");

    startTransition(async () => {
      const result = await updateProjectFeaturedAction({
        id: projectId,
        featured: !featured,
      });

      setMessage(result.message);

      if (result.success) {
        router.refresh();
      }
    });
  }

  function saveOrder() {
    const parsedOrder = Number(order);

    if (
      !Number.isInteger(parsedOrder) ||
      parsedOrder < 0 ||
      parsedOrder > 100000
    ) {
      setMessage("Enter a whole number between 0 and 100000.");
      return;
    }

    setMessage("");

    startTransition(async () => {
      const result = await updateProjectOrderAction({
        id: projectId,
        sortOrder: parsedOrder,
      });

      setMessage(result.message);

      if (result.success) {
        router.refresh();
      }
    });
  }

  return (
    <div className="flex min-w-36 flex-col gap-3">
      <button
        type="button"
        onClick={toggleFeatured}
        disabled={isPending}
        className={`rounded-lg px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
          featured
            ? "bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-500/15 dark:text-amber-300"
            : "border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        }`}
      >
        {isPending
          ? "Updating..."
          : featured
            ? "Remove Featured"
            : "Mark Featured"}
      </button>

      <div className="flex items-center gap-2">
        <input
          type="number"
          min={0}
          max={100000}
          step={1}
          value={order}
          onChange={(event) => setOrder(event.target.value)}
          disabled={isPending}
          aria-label="Project display order"
          className="w-20 rounded-lg border border-zinc-200 bg-white px-2 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-500 disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
        />

        <button
          type="button"
          onClick={saveOrder}
          disabled={isPending || Number(order) === sortOrder}
          className="rounded-lg border border-zinc-200 px-3 py-2 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          Save
        </button>
      </div>

      {message && (
        <span
          role="status"
          className="text-xs text-zinc-500"
        >
          {message}
        </span>
      )}
    </div>
  );
}