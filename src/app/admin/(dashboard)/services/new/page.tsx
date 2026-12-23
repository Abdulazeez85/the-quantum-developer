
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ServiceForm } from "@/components/admin/services/service-form";

export default function NewServicePage() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-8">
      <div>
        <Link
          href="/admin/services"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-zinc-950 dark:hover:text-white"
        >
          <ArrowLeft className="size-4" />
          Back to Services
        </Link>

        <div className="mt-5">
          <p className="text-sm font-medium text-zinc-500">
            WORKSPACE / SERVICES / NEW
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
            Create Service
          </h1>

          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Add a new service to your portfolio.
          </p>
        </div>
      </div>

      <ServiceForm mode="create" />
    </div>
  );
}
