
import Image from "next/image";
import Link from "next/link";

type FeaturedProject = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  liveUrl: string | null;
  images: {
    imageUrl: string;
    altText: string | null;
    isCover: boolean;
  }[];
  categories: {
    category: {
      name: string;
    };
  }[];
  skills: {
    skill: {
      name: string;
    };
  }[];
};

type FeaturedProjectsSectionProps = {
  projects: FeaturedProject[];
};

export function FeaturedProjectsSection({
  projects,
}: FeaturedProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="bg-zinc-50 py-24 dark:bg-zinc-900/40 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400">
              Selected work
            </p>

            <h2 className="mt-5 text-4xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
              Featured <span className="text-indigo-600">Projects.</span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-zinc-600 dark:text-zinc-400">
              A selection of digital products and software solutions I have
              worked on.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex w-fit items-center gap-2 font-bold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-400"
          >
            View all projects
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="mt-16 rounded-2xl border border-dashed border-zinc-300 px-6 py-16 text-center dark:border-zinc-700">
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
              Projects coming soon
            </h3>

            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
              New projects will appear here as they are published.
            </p>
          </div>
        ) : (
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => {
              const coverImage =
                project.images.find((image) => image.isCover) ??
                project.images[0];

              return (
                <article
                  key={project.id}
                  className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="relative block aspect-[16/10] overflow-hidden bg-zinc-100 dark:bg-zinc-900"
                  >
                    {coverImage ? (
                      <Image
                        src={coverImage.imageUrl}
                        alt={coverImage.altText || project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-zinc-400">
                        Project preview
                      </div>
                    )}
                  </Link>

                  <div className="p-7">
                    <div className="flex flex-wrap gap-2">
                      {project.categories.map(({ category }) => (
                        <span
                          key={category.name}
                          className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                        >
                          {category.name}
                        </span>
                      ))}
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-zinc-950 dark:text-white">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                      {project.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.skills.slice(0, 4).map(({ skill }) => (
                        <span
                          key={skill.name}
                          className="text-xs font-medium text-zinc-500 dark:text-zinc-400"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 flex items-center gap-5 border-t border-zinc-100 pt-5 dark:border-zinc-800">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="text-sm font-bold text-zinc-900 transition hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
                      >
                        View case study →
                      </Link>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-semibold text-zinc-500 transition hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
                        >
                          Live site ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
