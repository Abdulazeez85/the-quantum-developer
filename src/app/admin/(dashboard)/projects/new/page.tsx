
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ProjectForm } from "@/components/admin/projects/project-form";
import { getProjectFormOptions } from "@/lib/admin/projects/service";
import { connection } from "next/server";

export default async function NewProjectPage() {

    await connection();

  const options = await getProjectFormOptions();

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <Link
          href="/admin/projects"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to projects
        </Link>

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Create project
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Add a new project to your portfolio.
          </p>
        </div>
      </div>

      <ProjectForm mode="create" options={options} />
    </div>
  );
}
