
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";

import { getPublishedProjects } from "@/lib/projects/service";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore selected web development and software engineering projects by The Quantum Developer.",
};

export const instant = false;

export default async function ProjectsPage() {
  await connection();

  const projects = await getPublishedProjects();

  return (
    <div className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
      <section className="mb-16 max-w-3xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
          My Work
        </p>

        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Projects built to solve real problems.
        </h1>

        <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Explore a selection of websites, applications, and digital solutions
          designed and developed with a focus on usability, performance, and
          business value.
        </p>
      </section>

      {projects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 px-6 py-20 text-center dark:border-zinc-700">
          <h2 className="text-xl font-semibold">Projects coming soon</h2>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            Published projects will appear here once they are available.
          </p>
        </div>
      ) : (
        <div className="grid gap-10 md:grid-cols-2">
          {projects.map((project) => {
            const coverImage =
              project.images.find((image) => image.isCover) ??
              project.images[0];

            return (
              <article
                key={project.id}
                className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="block"
                  aria-label={`View ${project.title} project`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                    {coverImage ? (
                      <Image
                        src={coverImage.imageUrl}
                        alt={coverImage.altText ?? project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-zinc-500">
                        Project preview unavailable
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="mb-4 flex flex-wrap gap-2">
                      {project.categories.map(({ category }) => (
                        <span
                          key={category.id}
                          className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                        >
                          {category.name}
                        </span>
                      ))}
                    </div>

                    <h2 className="text-2xl font-semibold tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                      {project.title}
                    </h2>

                    <p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-400">
                      {project.summary}
                    </p>

                    {project.skills.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.skills.slice(0, 5).map(({ skill }) => (
                          <span
                            key={skill.id}
                            className="rounded-md border border-zinc-200 px-2.5 py-1 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
                          >
                            {skill.name}
                          </span>
                        ))}
                      </div>
                    )}

                    <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                      View project
                      <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
