
"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  ImagePlus,
  Loader2,
  Save,
  Trash2,
  Upload,
} from "lucide-react";

import {
  createProjectAction,
  updateProjectAction,
  cleanupProjectImagesAction,
  type ProjectActionResult,
} from "@/app/admin/(dashboard)/projects/actions";
import { uploadProjectImage } from "@/lib/cloudinary-upload";
import {
  projectSchema,
  type ProjectFormValues,
} from "@/lib/admin/projects/validation";

type ProjectFormOptions = {
  categories: {
    id: string;
    name: string;
    slug: string;
  }[];
  skills: {
    id: string;
    name: string;
    category: {
      id: string;
      name: string;
    } | null;
  }[];
};

type ProjectFormProps = {
  mode: "create" | "edit";
  options: ProjectFormOptions;
  initialValues?: ProjectFormValues;
  projectId?: string;
};

const emptyValues: ProjectFormValues = {
  title: "",
  slug: "",
  summary: "",
  description: "",
  problem: null,
  solution: null,
  role: null,
  clientName: null,
  liveUrl: null,
  repositoryUrl: null,
  startDate: null,
  completionDate: null,
  status: "DRAFT",
  featured: false,
  categoryIds: [],
  skillIds: [],
  images: [],
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function inputValue(value: string | null | undefined) {
  return value ?? "";
}

export function ProjectForm({
  mode,
  options,
  initialValues,
  projectId,
}: ProjectFormProps) {
  const router = useRouter();

  const [values, setValues] = useState<ProjectFormValues>(
    initialValues ?? emptyValues,
  );

  const [slugManuallyEdited, setSlugManuallyEdited] =
    useState(Boolean(initialValues?.slug));

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [isPending, startTransition] = useTransition();

  const groupedSkills = useMemo(() => {
    const groups = new Map<string, typeof options.skills>();

    for (const skill of options.skills) {
      const groupName = skill.category?.name ?? "Uncategorized";
      const existing = groups.get(groupName) ?? [];
      groups.set(groupName, [...existing, skill]);
    }

    return Array.from(groups.entries());
  }, [options]);

  function updateField<K extends keyof ProjectFormValues>(
    field: K,
    value: ProjectFormValues[K],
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

  function updateTextField(
    field: keyof ProjectFormValues,
    value: string,
  ) {
    updateField(field, value === "" ? null : value);
  }

  function toggleSelection(
    field: "categoryIds" | "skillIds",
    id: string,
  ) {
    const current = values[field];

    updateField(
      field,
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  function updateImage(
    index: number,
    changes: Partial<ProjectFormValues["images"][number]>,
  ) {
    setValues((current) => ({
      ...current,
      images: current.images.map((image, imageIndex) => {
        if (imageIndex !== index) {
          return changes.isCover
            ? { ...image, isCover: false }
            : image;
        }

        return {
          ...image,
          ...changes,
        };
      }),
    }));
  }

  async function removeImage(index: number) {
  const image = values.images[index];

  if (!image) return;

  const isNewUpload = !initialValues?.images.some(
    (existingImage) => existingImage.publicId === image.publicId,
  );

  setValues((current) => ({
    ...current,
    images: current.images
      .filter((_, imageIndex) => imageIndex !== index)
      .map((item, imageIndex) => ({
        ...item,
        sortOrder: imageIndex,
      })),
  }));

  if (isNewUpload) {
    const result = await cleanupProjectImagesAction([
      image.publicId,
    ]);

    if (!result.success) {
      setMessage(
        "Image removed from the form, but Cloudinary cleanup could not be confirmed.",
      );
    }
  }
}

  
async function handleImageUpload(
  event: React.ChangeEvent<HTMLInputElement>,
) {
  const files = Array.from(event.target.files ?? []);

  event.target.value = "";

  if (!files.length) return;

  if (values.images.length + files.length > 20) {
    setMessage("A project can have a maximum of 20 images.");
    return;
  }

  setUploading(true);
  setMessage("");

  const uploadedImages: ProjectFormValues["images"] = [];
  let uploadError = "";

  try {
    for (const file of files) {
      const uploaded = await uploadProjectImage(file);

      uploadedImages.push({
        imageUrl: uploaded.secureUrl,
        publicId: uploaded.publicId,
        altText: null,
        caption: null,
        isCover: false,
        sortOrder: values.images.length + uploadedImages.length,
      });
    }
  } catch (error) {
    uploadError =
      error instanceof Error
        ? error.message
        : "Image upload failed.";
  } finally {
    if (uploadedImages.length > 0) {
      setValues((current) => ({
        ...current,
        images: [
          ...current.images,
          ...uploadedImages.map((image, index) => ({
            ...image,
            sortOrder: current.images.length + index,
          })),
        ],
      }));
    }

    if (uploadError) {
      setMessage(
        uploadedImages.length > 0
          ? `${uploadedImages.length} image(s) uploaded successfully. Another upload failed: ${uploadError}`
          : uploadError,
      );
    } else {
      setMessage(
        `${uploadedImages.length} image(s) uploaded successfully.`,
      );
    }

    setUploading(false);
  }
}


  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setErrors({});

    const parsed = projectSchema.safeParse(values);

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

    if (mode === "edit" && !projectId) {
      setMessage("Missing project ID.");
      return;
    }

    startTransition(async () => {
      let result: ProjectActionResult;

      try {
        result =
          mode === "create"
            ? await createProjectAction(parsed.data)
            : await updateProjectAction({
                id: projectId!,
                ...parsed.data,
              });
      } catch {
        setMessage("Something went wrong. Please try again.");
        return;
      }

      setMessage(result.message);

      if (result.success) {
        router.push("/admin/projects");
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
            Basic information
          </h2>
          <p className="mt-1 text-sm text-zinc-500">
            The essential information visitors will see about this project.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Project title *</label>
            <input
              className={fieldClass}
              value={values.title}
              maxLength={120}
              required
              onChange={(event) => {
                const title = event.target.value;

                setValues((current) => ({
                  ...current,
                  title,
                  slug: slugManuallyEdited
                    ? current.slug
                    : slugify(title),
                }));
              }}
              placeholder="e.g. HOK Computers"
            />
            {errors.title && (
              <p className={errorClass}>{errors.title}</p>
            )}
          </div>

          <div>
            <label className={labelClass}>Project slug *</label>
            <input
              className={fieldClass}
              value={values.slug}
              maxLength={140}
              required
              onChange={(event) => {
                setSlugManuallyEdited(true);
                updateField(
                  "slug",
                  slugify(event.target.value),
                );
              }}
              placeholder="hok-computers"
            />
            {errors.slug && (
              <p className={errorClass}>{errors.slug}</p>
            )}
          </div>
        </div>

        <div className="mt-5">
          <label className={labelClass}>Short summary *</label>
          <textarea
            className={fieldClass}
            value={values.summary}
            maxLength={320}
            rows={3}
            required
            onChange={(event) =>
              updateField("summary", event.target.value)
            }
            placeholder="Briefly describe the project and its value."
          />
          <div className="mt-1 flex justify-between">
            {errors.summary ? (
              <p className={errorClass}>{errors.summary}</p>
            ) : (
              <span />
            )}
            <span className="text-xs text-zinc-400">
              {values.summary.length}/320
            </span>
          </div>
        </div>

        <div className="mt-5">
          <label className={labelClass}>Full description *</label>
          <textarea
            className={fieldClass}
            value={values.description}
            rows={7}
            required
            onChange={(event) =>
              updateField("description", event.target.value)
            }
            placeholder="Describe what you built, how it works, and the technologies involved."
          />
          {errors.description && (
            <p className={errorClass}>{errors.description}</p>
          )}
        </div>
      </section>

      <section className={sectionClass}>
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Case study
          </h2>
          <p className="mt-1 text-sm text-zinc-500">
            Explain the problem, solution and your contribution.
          </p>
        </div>

        <div className="space-y-5">
          <div>
            <label className={labelClass}>Problem</label>
            <textarea
              className={fieldClass}
              rows={4}
              value={inputValue(values.problem)}
              onChange={(event) =>
                updateTextField("problem", event.target.value)
              }
              placeholder="What problem did this project solve?"
            />
          </div>

          <div>
            <label className={labelClass}>Solution</label>
            <textarea
              className={fieldClass}
              rows={4}
              value={inputValue(values.solution)}
              onChange={(event) =>
                updateTextField("solution", event.target.value)
              }
              placeholder="How did you solve the problem?"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Your role</label>
              <input
                className={fieldClass}
                maxLength={120}
                value={inputValue(values.role)}
                onChange={(event) =>
                  updateTextField("role", event.target.value)
                }
                placeholder="e.g. Full-Stack Developer"
              />
            </div>

            <div>
              <label className={labelClass}>Client or organization</label>
              <input
                className={fieldClass}
                maxLength={160}
                value={inputValue(values.clientName)}
                onChange={(event) =>
                  updateTextField("clientName", event.target.value)
                }
                placeholder="Client name"
              />
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Project links and dates
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Live project URL</label>
            <input
              className={fieldClass}
              type="url"
              value={inputValue(values.liveUrl)}
              onChange={(event) =>
                updateTextField("liveUrl", event.target.value)
              }
              placeholder="https://example.com"
            />
            {errors.liveUrl && (
              <p className={errorClass}>{errors.liveUrl}</p>
            )}
          </div>

          <div>
            <label className={labelClass}>Repository URL</label>
            <input
              className={fieldClass}
              type="url"
              value={inputValue(values.repositoryUrl)}
              onChange={(event) =>
                updateTextField("repositoryUrl", event.target.value)
              }
              placeholder="https://github.com/username/project"
            />
            {errors.repositoryUrl && (
              <p className={errorClass}>{errors.repositoryUrl}</p>
            )}
          </div>

          <div>
            <label className={labelClass}>Start date</label>
            <input
              className={fieldClass}
              type="date"
              value={inputValue(values.startDate)}
              onChange={(event) =>
                updateTextField("startDate", event.target.value)
              }
            />
          </div>

          <div>
            <label className={labelClass}>Completion date</label>
            <input
              className={fieldClass}
              type="date"
              value={inputValue(values.completionDate)}
              onChange={(event) =>
                updateTextField("completionDate", event.target.value)
              }
            />
            {errors.completionDate && (
              <p className={errorClass}>
                {errors.completionDate}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className={sectionClass}>
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Categories and skills
          </h2>
          <p className="mt-1 text-sm text-zinc-500">
            Select multiple categories and technologies.
          </p>
        </div>

        <div>
          <h3 className={labelClass}>Project categories</h3>

          {options.categories.length === 0 ? (
            <p className="mt-3 text-sm text-zinc-500">
              No categories available. Create categories first.
            </p>
          ) : (
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {options.categories.map((category) => (
                <label
                  key={category.id}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-zinc-200 p-3 text-sm dark:border-zinc-700"
                >
                  <input
                    type="checkbox"
                    checked={values.categoryIds.includes(category.id)}
                    onChange={() =>
                      toggleSelection("categoryIds", category.id)
                    }
                    className="size-4 accent-zinc-900"
                  />
                  {category.name}
                </label>
              ))}
            </div>
          )}

          {errors.categoryIds && (
            <p className={errorClass}>{errors.categoryIds}</p>
          )}
        </div>

        <div className="mt-7">
          <h3 className={labelClass}>Technologies and skills</h3>

          {options.skills.length === 0 ? (
            <p className="mt-3 text-sm text-zinc-500">
              No skills available. Add skills first.
            </p>
          ) : (
            <div className="mt-4 space-y-5">
              {groupedSkills.map(([groupName, skills]) => (
                <div key={groupName}>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-500">
                    {groupName}
                  </p>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {skills.map((skill) => (
                      <label
                        key={skill.id}
                        className="flex cursor-pointer items-center gap-3 rounded-xl border border-zinc-200 p-3 text-sm dark:border-zinc-700"
                      >
                        <input
                          type="checkbox"
                          checked={values.skillIds.includes(skill.id)}
                          onChange={() =>
                            toggleSelection("skillIds", skill.id)
                          }
                          className="size-4 accent-zinc-900"
                        />
                        {skill.name}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {errors.skillIds && (
            <p className={errorClass}>{errors.skillIds}</p>
          )}
        </div>
      </section>

      <section className={sectionClass}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
              Project gallery
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              Upload up to 20 images. Select one cover image when publishing.
            </p>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200">
            {uploading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Upload className="size-4" />
            )}
            {uploading ? "Uploading..." : "Upload images"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              multiple
              disabled={uploading || isPending}
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
        </div>

        {values.images.length === 0 ? (
          <div className="rounded-xl border border-dashed border-zinc-300 px-5 py-12 text-center dark:border-zinc-700">
            <ImagePlus className="mx-auto size-8 text-zinc-400" />
            <p className="mt-3 text-sm text-zinc-500">
              No project images uploaded yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2">
            {values.images.map((image, index) => (
              <div
                key={image.publicId}
                className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-700"
              >
                <div className="relative aspect-video bg-zinc-100 dark:bg-zinc-800">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image.imageUrl}
                    alt={inputValue(image.altText)}
                    className="size-full object-cover"
                  />

                  {image.isCover && (
                    <span className="absolute left-3 top-3 rounded-full bg-zinc-900 px-3 py-1 text-xs font-medium text-white">
                      Cover image
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute right-3 top-3 rounded-full bg-white p-2 text-red-600 shadow transition hover:bg-red-50"
                    aria-label="Remove image"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>

                <div className="space-y-3 p-4">
                  <label className="flex items-center gap-2 text-sm font-medium">
                    <input
                      type="radio"
                      name="cover-image"
                      checked={image.isCover}
                      onChange={() =>
                        updateImage(index, { isCover: true })
                      }
                      className="size-4 accent-zinc-900"
                    />
                    Use as cover image
                  </label>

                  <div>
                    <label className={labelClass}>Alt text</label>
                    <input
                      className={fieldClass}
                      value={inputValue(image.altText)}
                      maxLength={250}
                      onChange={(event) =>
                        updateImage(index, {
                          altText: event.target.value || null,
                        })
                      }
                      placeholder="Describe this image"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Caption</label>
                    <input
                      className={fieldClass}
                      value={inputValue(image.caption)}
                      maxLength={500}
                      onChange={(event) =>
                        updateImage(index, {
                          caption: event.target.value || null,
                        })
                      }
                      placeholder="Optional image caption"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {errors.images && (
          <p className={errorClass}>{errors.images}</p>
        )}
      </section>

      <section className={sectionClass}>
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            Publishing settings
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Project status</label>
            <select
              className={fieldClass}
              value={values.status}
              onChange={(event) =>
                updateField(
                  "status",
                  event.target.value as ProjectFormValues["status"],
                )
              }
            >
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>

          <div className="flex items-end">
            <label className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-zinc-200 p-4 text-sm dark:border-zinc-700">
              <input
                type="checkbox"
                checked={values.featured}
                onChange={(event) =>
                  updateField("featured", event.target.checked)
                }
                className="size-4 accent-zinc-900"
              />
              <span>
                <span className="block font-medium text-zinc-900 dark:text-white">
                  Featured project
                </span>
                <span className="mt-1 block text-xs text-zinc-500">
                  Highlight this project on your portfolio.
                </span>
              </span>
            </label>
          </div>
        </div>

        {values.status === "PUBLISHED" &&
          !values.images.some((image) => image.isCover) && (
            <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800 dark:bg-amber-950/30 dark:text-amber-300">
              Select a cover image before publishing this project.
            </p>
          )}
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
          onClick={() => router.push("/admin/projects")}
          disabled={isPending || uploading}
          className="rounded-xl border border-zinc-300 px-5 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isPending || uploading}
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
              ? "Create project"
              : "Save changes"}
        </button>
      </div>
    </form>
  );
}
