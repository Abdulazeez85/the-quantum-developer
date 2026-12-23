
"use client";

import { useState, useTransition } from "react";
import { Loader2, Save } from "lucide-react";

import { updateServiceOrderAction } from "@/app/admin/(dashboard)/services/actions";

type ServiceOrderControlProps = {
  serviceId: string;
  sortOrder: number;
};

export function ServiceOrderControl({
  serviceId,
  sortOrder,
}: ServiceOrderControlProps) {
  const [order, setOrder] = useState(String(sortOrder));
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSave() {
    const parsedOrder = Number(order);

    if (
      !Number.isSafeInteger(parsedOrder) ||
      parsedOrder < 0 ||
      parsedOrder > 100000
    ) {
      setMessage("Enter a valid order between 0 and 100000.");
      return;
    }

    setMessage("");

    startTransition(async () => {
      try {
        const result = await updateServiceOrderAction({
          id: serviceId,
          sortOrder: parsedOrder,
        });

        setMessage(result.message);
      } catch {
        setMessage("Unable to update display order.");
      }
    });
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <input
          type="number"
          min={0}
          max={100000}
          step={1}
          value={order}
          disabled={isPending}
          onChange={(event) => setOrder(event.target.value)}
          className="w-20 rounded-lg border border-zinc-300 bg-white px-2 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
          aria-label="Service display order"
        />

        <button
          type="button"
          onClick={handleSave}
          disabled={isPending}
          aria-label="Save display order"
          className="inline-flex items-center justify-center rounded-lg border border-zinc-300 p-2 text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          {isPending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Save className="size-4" />
          )}
        </button>
      </div>

      {message && (
        <p role="status" className="text-xs text-zinc-500">
          {message}
        </p>
      )}
    </div>
  );
}
