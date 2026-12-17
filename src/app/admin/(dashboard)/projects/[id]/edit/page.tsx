
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft } from "lucide-react";

import { ProjectForm } from "@/components/admin/projects/project-form";
import {
  getProjectById,
  getProjectFormOptions,
} from "@/lib/admin/projects/service";
import type { ProjectFormValues } from "@/lib/admin/projects/validation";

type EditProjectPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditProjectPage({
  params,
}: EditProjectPageProps) {
  await connection();

  const { id } = await params;

  const [project, options] = await Promise.all([
    getProjectById(id),
    getProjectFormOptions(),
  ]);

  if (!project) {
    notFound();
  }

  const initialValues: ProjectFormValues = {
    title: project.title,
    slug: project.slug,
    summary: project.summary,
    description: project.description,
    problem: project.problem,
    solution: project.solution,
    role: project.role,
    clientName: project.clientName,
    liveUrl: project.liveUrl,
    repositoryUrl: project.repositoryUrl,
    startDate: project.startDate?.toISOString().slice(0, 10) ?? null,
    completionDate:
      project.completionDate?.toISOString().slice(0, 10) ?? null,
    status: project.status,
    featured: project.featured,
    categoryIds: project.categories.map(
      (assignment) => assignment.category.id,
    ),
    skillIds: project.skills.map(
      (assignment) => assignment.skill.id,
    ),
    images: project.images.map((image) => ({
      imageUrl: image.imageUrl,
      publicId: image.publicId,
      altText: image.altText,
      caption: image.caption,
      isCover: image.isCover,
      sortOrder: image.sortOrder,
    })),
  };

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
            Edit project
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Update the details, images, categories, and visibility of this
            project.
          </p>
        </div>
      </div>

      <ProjectForm
        mode="edit"
        projectId={project.id}
        options={options}
        initialValues={initialValues}
      />
    </div>
  );
}
