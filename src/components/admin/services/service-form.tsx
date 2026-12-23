
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";

import {
  createServiceAction,
  updateServiceAction,
  type ServiceActionResult,
} from "@/app/admin/(dashboard)/services/actions";
import {
  serviceSchema,
  type ServiceFormValues,
} from "@/lib/admin/services/validation";

type ServiceFormProps = {
  mode: "create" | "edit";
  initialValues?: ServiceFormValues;
  serviceId?: string;
};

const emptyValues: ServiceFormValues = {
  title: "",
  slug: "",
  description: "",
  icon: "code",
  sortOrder: 0,
  isActive: true,
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function ServiceForm({
  mode,
  initialValues,
  serviceId,
}: ServiceFormProps) {
  const router = useRouter();

  const [values, setValues] = useState<ServiceFormValues>(
    initialValues ?? emptyValues,
  );

  const [slugManuallyEdited, setSlugManuallyEdited] =
    useState(Boolean(initialValues?.slug));

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  function updateField<K extends keyof ServiceFormValues>(
    field: K,
    value: ServiceFormValues[K],
  ) {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => ({
      ...current,
      [field]: "",
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");
    setErrors({});

    const parsed = serviceSchema.safeParse(values);

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};

      for (const issue of parsed.error.issues) {
        const field = String(issue.path[0] ?? "form");

        if (!nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }

      setErrors(nextErrors);
      setMessage("Please correct the highlighted fields.");
      return;
    }

    if (mode === "edit" && !serviceId) {
      setMessage("Missing service ID.");
      return;
    }

    startTransition(async () => {
      let result: ServiceActionResult;

      try {
        result =
          mode === "create"
            ? await createServiceAction(parsed.data)
            : await updateServiceAction({
                id: serviceId!,
                ...parsed.data,
              });
      } catch {
        setMessage("Something went wrong. Please try again.");
        return;
      }

      setMessage(result.message);

      if (result.success) {
        router.push("/admin/services");
        router.refresh();
      }
    });
  }

  const fieldClass =
    "mt-2 w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-400 dark:focus:ring-zinc-800";

  const labelClass =
    "block text-sm font-medium text-zinc-800 dark:text-zinc-200";

  const sectionClass =
    "rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-7";

  const errorClass = "mt-1 text-xs text-red-600 dark:text-red-400";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <section className={sectionClass}>
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Service information
          </h2>
          <p className="mt-1 text-sm text-zinc-500">
            Add the details visitors will see on your portfolio.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Service title *</label>
            <input
              className={fieldClass}
              value={values.title}
              maxLength={120}
              required
              disabled={isPending}
              onChange={(event) => {
                const title = event.target.value;

                setValues((current) => ({
                  ...current,
                  title,
                  slug: slugManuallyEdited
                    ? current.slug
                    : slugify(title),
                }));

                setErrors((current) => ({
                  ...current,
                  title: "",
                  slug: "",
                }));
              }}
              placeholder="e.g. Web Development"
            />
            {errors.title && (
              <p className={errorClass}>{errors.title}</p>
            )}
          </div>

          <div>
            <label className={labelClass}>Service slug *</label>
            <input
              className={fieldClass}
              value={values.slug}
              maxLength={140}
              required
              disabled={isPending}
              onChange={(event) => {
                setSlugManuallyEdited(true);
                updateField("slug", slugify(event.target.value));
              }}
              placeholder="web-development"
            />
            {errors.slug && (
              <p className={errorClass}>{errors.slug}</p>
            )}
          </div>
        </div>

        <div className="mt-5">
          <label className={labelClass}>Description *</label>
          <textarea
            className={fieldClass}
            value={values.description}
            maxLength={2000}
            rows={5}
            required
            disabled={isPending}
            onChange={(event) =>
              updateField("description", event.target.value)
            }
            placeholder="Describe this service and the value it provides to clients."
          />
          <div className="mt-1 flex justify-between">
            {errors.description ? (
              <p className={errorClass}>{errors.description}</p>
            ) : (
              <span />
            )}
            <span className="text-xs text-zinc-400">
              {values.description.length}/2000
            </span>
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Display settings
          </h2>
          <p className="mt-1 text-sm text-zinc-500">
            Control how this service appears on your homepage.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Service icon</label>
            <select
              className={fieldClass}
              value={values.icon ?? "code"}
              disabled={isPending}
              onChange={(event) =>
                updateField(
                  "icon",
                  event.target.value as ServiceFormValues["icon"],
                )
              }
            >
              <option value="code">Code</option>
              <option value="ecommerce">E-commerce</option>
              <option value="dashboard">Dashboard</option>
              <option value="website">Website</option>
              <option value="api">API Development</option>
              <option value="seo">SEO</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Display order</label>
            <input
              className={fieldClass}
              type="number"
              min={0}
              max={100000}
              step={1}
              value={values.sortOrder}
              disabled={isPending}
              onChange={(event) =>
                updateField(
                  "sortOrder",
                  Number(event.target.value),
                )
              }
            />
            {errors.sortOrder && (
              <p className={errorClass}>{errors.sortOrder}</p>
            )}
          </div>
        </div>

        <div className="mt-5">
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-zinc-200 p-4 text-sm dark:border-zinc-700">
            <input
              type="checkbox"
              checked={values.isActive}
              disabled={isPending}
              onChange={(event) =>
                updateField("isActive", event.target.checked)
              }
              className="size-4 accent-zinc-900"
            />
            <span>
              <span className="block font-medium text-zinc-900 dark:text-white">
                Active service
              </span>
              <span className="mt-1 block text-xs text-zinc-500">
                Active services are displayed on your public homepage.
              </span>
            </span>
          </label>
        </div>
      </section>

      {message && (
        <div
          role="status"
          className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
        >
          {message}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => router.push("/admin/services")}
          disabled={isPending}
          className="rounded-xl border border-zinc-300 px-5 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {isPending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Save className="size-4" />
          )}
          {isPending
            ? "Saving..."
            : mode === "create"
              ? "Create service"
              : "Save changes"}
        </button>
      </div>
    </form>
  );
}
