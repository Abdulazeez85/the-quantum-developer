
"use client";

import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { updateServiceStatusAction } from "@/app/admin/(dashboard)/services/actions";

type ServiceStatusControlProps = {
  serviceId: string;
  isActive: boolean;
};

export function ServiceStatusControl({
  serviceId,
  isActive,
}: ServiceStatusControlProps) {
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleToggle() {
    setMessage("");

    startTransition(async () => {
      try {
        const result = await updateServiceStatusAction({
          id: serviceId,
          isActive: !isActive,
        });

        setMessage(result.message);
      } catch {
        setMessage("Unable to update service status.");
      }
    });
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleToggle}
        disabled={isPending}
        className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-3 py-2 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
      >
        {isPending && <Loader2 className="size-3 animate-spin" />}
        {isActive ? "Deactivate" : "Activate"}
      </button>

      {message && (
        <p role="status" className="mt-1 text-xs text-zinc-500">
          {message}
        </p>
      )}
    </div>
  );
}
