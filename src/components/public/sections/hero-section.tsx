
import Link from "next/link";

type HeroSectionProps = {
  name?: string;
  headline?: string;
  bio?: string;
  resumeUrl?: string | null;
};

export function HeroSection({
  name = "The Quantum Developer",
  headline = "Full-Stack Software Engineer",
  bio = "I design and build modern websites, scalable web applications, and business-focused digital solutions that help ideas grow.",
  resumeUrl,
}: HeroSectionProps) {
  return (
    <section className="relative isolate overflow-hidden bg-white dark:bg-zinc-950">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-16 px-5 py-24 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:py-32">
        <div>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-300">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Available for opportunities
          </div>

          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400">
Hello, I&apos;m          </p>

          <h1 className="max-w-3xl text-5xl font-black leading-[1.08] tracking-tight text-zinc-950 dark:text-white sm:text-6xl lg:text-7xl">
            {name}
            <span className="text-indigo-600">.</span>
          </h1>

          <h2 className="mt-6 text-2xl font-bold leading-snug text-zinc-700 dark:text-zinc-200 sm:text-3xl">
            {headline}
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-600 dark:text-zinc-400 sm:text-lg">
            {bio}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-7 py-4 text-sm font-bold text-white transition hover:bg-indigo-700"
            >
              View My Work
              <span className="ml-2" aria-hidden="true">→</span>
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center justify-center rounded-full border border-zinc-300 px-7 py-4 text-sm font-bold text-zinc-800 transition hover:border-indigo-600 hover:text-indigo-600 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-indigo-400 dark:hover:text-indigo-400"
            >
Let&apos;s Talk            </Link>

            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-zinc-300 px-7 py-4 text-sm font-bold text-zinc-800 transition hover:border-indigo-600 hover:text-indigo-600 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-indigo-400 dark:hover:text-indigo-400"
              >
                Download CV
              </a>
            )}
          </div>
        </div>

        <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
          <div className="absolute inset-0 rounded-[3rem] border border-indigo-200/70 rotate-6 dark:border-indigo-900/70" />
          <div className="absolute inset-4 rounded-[2.5rem] border border-violet-200/70 -rotate-6 dark:border-violet-900/70" />

          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[2.5rem] bg-zinc-950 p-8 text-white shadow-2xl shadow-indigo-950/20 dark:bg-zinc-900 sm:p-10">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold tracking-widest text-indigo-300">
                THE QUANTUM DEVELOPER
              </span>
              <span className="h-3 w-3 rounded-full bg-green-400 shadow-[0_0_15px_rgba(74,222,128,0.8)]" />
            </div>

            <div className="space-y-5">
              <p className="font-mono text-sm text-indigo-300">
                {"<developer>"}
              </p>

              <p className="text-4xl font-black tracking-tight sm:text-5xl">
                Build.
                <br />
                Create.
                <br />
                <span className="text-indigo-400">Innovate.</span>
              </p>

              <p className="font-mono text-sm text-zinc-400">
                {"</developer>"}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {["React", "Next.js", "Node.js", "TypeScript"].map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
