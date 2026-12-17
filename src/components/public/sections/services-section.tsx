
import {
  Code2,
  ShoppingCart,
  LayoutDashboard,
  PanelsTopLeft,
  Server,
  Search,
  type LucideIcon,
} from "lucide-react";

type ServiceItem = {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon: string | null;
};

type ServicesSectionProps = {
  services: ServiceItem[];
};

const serviceIcons: Record<string, LucideIcon> = {
  code: Code2,
  ecommerce: ShoppingCart,
  dashboard: LayoutDashboard,
  website: PanelsTopLeft,
  api: Server,
  seo: Search,
};

export function ServicesSection({
  services,
}: ServicesSectionProps) {
  if (services.length === 0) {
    return null;
  }

  return (
    <section
      id="services"
      className="bg-white py-24 dark:bg-zinc-950 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400">
            What I do
          </p>

          <h2 className="mt-5 text-4xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
            Services I <span className="text-indigo-600">Offer.</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-zinc-600 dark:text-zinc-400">
            Digital solutions designed to help businesses establish their
            online presence, improve operations, and grow.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon =
              serviceIcons[service.icon?.toLowerCase() ?? ""] ?? Code2;

            return (
              <article
                key={service.id}
                className="group rounded-2xl border border-zinc-200 bg-zinc-50 p-8 transition duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-950/5 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-indigo-800"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-950 dark:text-indigo-400">
                  <Icon size={26} strokeWidth={1.8} />
                </div>

                <span className="mt-8 block text-xs font-bold tracking-widest text-zinc-400">
                  SERVICE {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-3 text-xl font-bold text-zinc-950 dark:text-white">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
