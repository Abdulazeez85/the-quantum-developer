
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

type StatCardProps = {
  title: string;
  value: number;
  description: string;
  icon: LucideIcon;
};

export function StatCard({
  title,
  value,
  description,
  icon: Icon,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            {title}
          </p>

          <p className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
            {value.toLocaleString()}
          </p>
        </div>

        <div className="rounded-xl bg-zinc-100 p-3 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
          <Icon size={21} />
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
        <ArrowUpRight size={14} />
        <span>{description}</span>
      </div>
    </div>
  );
}
