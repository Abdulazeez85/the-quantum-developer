
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft, ArrowUpRight, Code2, Globe } from "lucide-react";
import { getPublishedProjectBySlug } from "@/lib/projects/service";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const instant = false;

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  await connection();

  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: project.images
        .filter((image) => image.isCover)
        .map((image) => image.imageUrl),
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectPageProps) {
  await connection();

  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const coverImage =
    project.images.find((image) => image.isCover) ??
    project.images[0];

  const galleryImages = project.images.filter(
    (image) => !image.isCover,
  );

  return (
    <article className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
      <Link
        href="/projects"
        className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
      >
        <ArrowLeft size={16} />
        Back to Projects
      </Link>

      <header className="mb-12 max-w-4xl">
        <div className="mb-5 flex flex-wrap gap-2">
          {project.categories.map(({ category }) => (
            <span
              key={category.id}
              className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
            >
              {category.name}
            </span>
          ))}
        </div>

        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {project.title}
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          {project.summary}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400"
            >
              <Globe size={16} />
              Visit Live Website
              <ArrowUpRight size={16} />
            </a>
          )}

          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-6 py-3 text-sm font-semibold transition hover:border-indigo-600 hover:text-indigo-600 dark:border-zinc-700 dark:hover:border-indigo-400 dark:hover:text-indigo-400"
            >
<Code2 size={16} />
              View Source Code
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </header>

      {coverImage && (
        <div className="relative mb-16 aspect-[16/9] overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900">
          <Image
            src={coverImage.imageUrl}
            alt={coverImage.altText ?? project.title}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
        </div>
      )}

      <div className="grid gap-16 lg:grid-cols-[1fr_300px]">
        <div className="space-y-14">
          <section>
            <h2 className="text-2xl font-bold">Project Overview</h2>
            <div className="mt-5 whitespace-pre-line text-base leading-8 text-zinc-600 dark:text-zinc-400">
              {project.description}
            </div>
          </section>

          {project.problem && (
            <section>
              <h2 className="text-2xl font-bold">The Challenge</h2>
              <p className="mt-5 whitespace-pre-line leading-8 text-zinc-600 dark:text-zinc-400">
                {project.problem}
              </p>
            </section>
          )}

          {project.solution && (
            <section>
              <h2 className="text-2xl font-bold">The Solution</h2>
              <p className="mt-5 whitespace-pre-line leading-8 text-zinc-600 dark:text-zinc-400">
                {project.solution}
              </p>
            </section>
          )}

          {galleryImages.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold">Project Gallery</h2>

              <div className="mt-7 grid gap-6 sm:grid-cols-2">
                {galleryImages.map((image) => (
                  <div
                    key={image.id}
                    className="relative aspect-[4/3] overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-900"
                  >
                    <Image
                      src={image.imageUrl}
                      alt={image.altText ?? project.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-8">
          <section className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
            <h2 className="text-lg font-semibold">Project Information</h2>

            <dl className="mt-6 space-y-5 text-sm">
              {project.role && (
                <div>
                  <dt className="text-zinc-500">My Role</dt>
                  <dd className="mt-1 font-medium">{project.role}</dd>
                </div>
              )}

              {project.clientName && (
                <div>
                  <dt className="text-zinc-500">Client</dt>
                  <dd className="mt-1 font-medium">{project.clientName}</dd>
                </div>
              )}

              {project.startDate && (
                <div>
                  <dt className="text-zinc-500">Started</dt>
                  <dd className="mt-1 font-medium">
                    {project.startDate.toLocaleDateString("en", {
                      month: "long",
                      year: "numeric",
                    })}
                  </dd>
                </div>
              )}

              {project.completionDate && (
                <div>
                  <dt className="text-zinc-500">Completed</dt>
                  <dd className="mt-1 font-medium">
                    {project.completionDate.toLocaleDateString("en", {
                      month: "long",
                      year: "numeric",
                    })}
                  </dd>
                </div>
              )}
            </dl>
          </section>

          {project.skills.length > 0 && (
            <section className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
              <h2 className="text-lg font-semibold">Technologies Used</h2>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.skills.map(({ skill }) => (
                  <span
                    key={skill.id}
                    className="rounded-md bg-zinc-100 px-3 py-2 text-xs font-medium dark:bg-zinc-800"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </section>
          )}
        </aside>
      </div>

      <div className="mt-20 border-t border-zinc-200 pt-10 dark:border-zinc-800">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
        >
          <ArrowLeft size={16} />
          Explore More Projects
        </Link>
      </div>
    </article>
  );
}
