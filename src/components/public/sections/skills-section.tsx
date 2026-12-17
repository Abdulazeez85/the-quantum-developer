
type SkillItem = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  category: {
    name: string;
  } | null;
};

type SkillsSectionProps = {
  skills: SkillItem[];
};

export function SkillsSection({ skills }: SkillsSectionProps) {
  if (skills.length === 0) {
    return null;
  }

  const groupedSkills = skills.reduce<Record<string, SkillItem[]>>(
    (groups, skill) => {
      const category = skill.category?.name ?? "Other";

      if (!groups[category]) {
        groups[category] = [];
      }

      groups[category].push(skill);

      return groups;
    },
    {},
  );

  return (
    <section
      id="skills"
      className="bg-white py-24 dark:bg-zinc-950 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400">
            My technical toolkit
          </p>

          <h2 className="mt-5 text-4xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
            Skills & <span className="text-indigo-600">Technologies.</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-zinc-600 dark:text-zinc-400">
            Technologies and tools I use to design, develop, and deliver
            modern digital solutions.
          </p>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(groupedSkills).map(([category, categorySkills]) => (
            <div
              key={category}
              className="rounded-2xl border border-zinc-200 bg-zinc-50 p-7 dark:border-zinc-800 dark:bg-zinc-900/50"
            >
              <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                {category}
              </h3>

              <div className="mt-6 flex flex-wrap gap-3">
                {categorySkills.map((skill) => (
                  <span
                    key={skill.id}
                    title={skill.description ?? skill.name}
                    className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-zinc-700 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-indigo-700 dark:hover:text-indigo-400"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
