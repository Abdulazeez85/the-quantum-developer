
type AboutSectionProps = {
  name?: string;
  bio?: string;
  location?: string | null;
};

const highlights = [
  {
    number: "01",
    title: "Problem Solving",
    description:
      "Turning business challenges and ideas into practical software solutions.",
  },
  {
    number: "02",
    title: "Full-Stack Development",
    description:
      "Building complete applications across frontend, backend, APIs, and databases.",
  },
  {
    number: "03",
    title: "Business Focus",
    description:
      "Creating digital products that prioritize usability, performance, and business value.",
  },
];

export function AboutSection({
  name = "The Quantum Developer",
  bio = "I am a Full-Stack Software Engineer passionate about building modern digital experiences and practical software solutions. I combine software engineering, web development, and business-focused thinking to turn ideas into useful products.",
  location = "Nigeria",
}: AboutSectionProps) {
  return (
    <section
      id="about"
      className="bg-zinc-50 py-24 dark:bg-zinc-900/40 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400">
              Get to know me
            </p>

            <h2 className="mt-5 text-4xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
              About <span className="text-indigo-600">Me.</span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-8 text-zinc-600 dark:text-zinc-400">
              Engineering thoughtful digital solutions through creativity,
              technical skill, and a focus on real-world results.
            </p>

            <div className="mt-10 border-l-2 border-indigo-600 pl-5">
              <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                Based in
              </p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {location}
              </p>
            </div>
          </div>

          <div>
            <p className="text-lg leading-9 text-zinc-700 dark:text-zinc-300">
              {bio}
            </p>

            <p className="mt-6 text-base leading-8 text-zinc-600 dark:text-zinc-400">
              My approach goes beyond writing code. I focus on understanding
              the problem, choosing the right technologies, and delivering
              maintainable solutions that can grow with the needs of a
              business.
            </p>

            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {highlights.map((item) => (
                <div
                  key={item.number}
                  className="border-t border-zinc-300 pt-5 dark:border-zinc-700"
                >
                  <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                    {item.number}
                  </span>

                  <h3 className="mt-4 text-lg font-bold text-zinc-950 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-10 text-sm font-medium text-zinc-500 dark:text-zinc-400">
              {name} · Software Engineering · Web Development · Digital Solutions
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
