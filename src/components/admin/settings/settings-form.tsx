"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { updateSiteSettingsAction } from "@/app/admin/(dashboard)/settings/actions";

import {
  siteSettingsSchema,
  type SiteSettingsFormValues,
} from "@/lib/admin/settings/validation";

type SettingsFormProps = {
  initialSettings: SiteSettingsFormValues;
};

const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white";

const labelClass =
  "mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300";

export function SettingsForm({
  initialSettings,
}: SettingsFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [settings, setSettings] =
    useState<SiteSettingsFormValues>(initialSettings);

  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  function updateField<
    Section extends keyof SiteSettingsFormValues,
    Field extends keyof SiteSettingsFormValues[Section],
  >(
    section: Section,
    field: Field,
    value: SiteSettingsFormValues[Section][Field],
  ) {
    setSettings((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [field]: value,
      },
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");
    setIsSuccess(false);

    const validation = siteSettingsSchema.safeParse(settings);

    if (!validation.success) {
      setMessage(
        validation.error.issues[0]?.message ??
          "Please check your settings.",
      );
      return;
    }

    startTransition(async () => {
      try {
        const result = await updateSiteSettingsAction(
          validation.data,
        );

        setMessage(result.message);
        setIsSuccess(result.success);

        if (result.success) {
          router.refresh();
        }
      } catch {
        setMessage("Something went wrong. Please try again.");
        setIsSuccess(false);
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* General settings */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-950 sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            General settings
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Configure your website identity and tagline.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Site name</label>
            <input
              className={inputClass}
              value={settings.general.siteName}
              onChange={(event) =>
                updateField(
                  "general",
                  "siteName",
                  event.target.value,
                )
              }
              maxLength={120}
              required
            />
          </div>

          <div>
            <label className={labelClass}>Tagline</label>
            <input
              className={inputClass}
              value={settings.general.tagline}
              onChange={(event) =>
                updateField(
                  "general",
                  "tagline",
                  event.target.value,
                )
              }
              maxLength={200}
            />
          </div>
        </div>
      </section>

      {/* Branding settings */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-950 sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Branding
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Set your website logo and browser favicon.
          </p>
        </div>

        <div className="grid gap-5">
          <div>
            <label className={labelClass}>Logo URL</label>
            <input
              type="url"
              className={inputClass}
              placeholder="https://..."
              value={settings.branding.logoUrl}
              onChange={(event) =>
                updateField(
                  "branding",
                  "logoUrl",
                  event.target.value,
                )
              }
            />
            <p className="mt-1 text-xs text-gray-500">
              Enter a publicly accessible HTTPS image URL.
            </p>
          </div>

          <div>
            <label className={labelClass}>Favicon URL</label>
            <input
              type="url"
              className={inputClass}
              placeholder="https://..."
              value={settings.branding.faviconUrl}
              onChange={(event) =>
                updateField(
                  "branding",
                  "faviconUrl",
                  event.target.value,
                )
              }
            />
          </div>
        </div>
      </section>

      {/* SEO settings */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-950 sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            SEO and social sharing
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Configure the default metadata used by search engines
            and social platforms.
          </p>
        </div>

        <div className="grid gap-5">
          <div>
            <label className={labelClass}>Default page title</label>
            <input
              className={inputClass}
              value={settings.seo.defaultTitle}
              onChange={(event) =>
                updateField(
                  "seo",
                  "defaultTitle",
                  event.target.value,
                )
              }
              maxLength={160}
              required
            />
          </div>

          <div>
            <label className={labelClass}>Meta description</label>
            <textarea
              className={inputClass}
              rows={4}
              value={settings.seo.metaDescription}
              onChange={(event) =>
                updateField(
                  "seo",
                  "metaDescription",
                  event.target.value,
                )
              }
              maxLength={320}
            />
            <p className="mt-1 text-xs text-gray-500">
              Maximum 320 characters.
            </p>
          </div>

          <div>
            <label className={labelClass}>SEO keywords</label>
            <textarea
              className={inputClass}
              rows={3}
              placeholder="Software Engineer, Web Developer, Next.js..."
              value={settings.seo.keywords}
              onChange={(event) =>
                updateField(
                  "seo",
                  "keywords",
                  event.target.value,
                )
              }
              maxLength={1000}
            />
            <p className="mt-1 text-xs text-gray-500">
              Separate keywords with commas.
            </p>
          </div>

          <div>
            <label className={labelClass}>
              Open Graph image URL
            </label>
            <input
              type="url"
              className={inputClass}
              placeholder="https://..."
              value={settings.seo.openGraphImageUrl}
              onChange={(event) =>
                updateField(
                  "seo",
                  "openGraphImageUrl",
                  event.target.value,
                )
              }
            />
            <p className="mt-1 text-xs text-gray-500">
              Image displayed when your website is shared on
              social media.
            </p>
          </div>
        </div>
      </section>

      {/* Footer settings */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-950 sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Footer settings
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage the description and copyright text displayed
            in your website footer.
          </p>
        </div>

        <div className="grid gap-5">
          <div>
            <label className={labelClass}>Footer description</label>
            <textarea
              className={inputClass}
              rows={4}
              value={settings.footer.description}
              onChange={(event) =>
                updateField(
                  "footer",
                  "description",
                  event.target.value,
                )
              }
              maxLength={500}
            />
          </div>

          <div>
            <label className={labelClass}>Copyright text</label>
            <input
              className={inputClass}
              value={settings.footer.copyrightText}
              onChange={(event) =>
                updateField(
                  "footer",
                  "copyrightText",
                  event.target.value,
                )
              }
              maxLength={200}
            />
            <p className="mt-1 text-xs text-gray-500">
              Use {"{year}"} as a placeholder for the current year.
            </p>
          </div>
        </div>
      </section>

      {/* Feedback */}
      {message && (
        <div
          role="status"
          className={`rounded-lg px-4 py-3 text-sm ${
            isSuccess
              ? "bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400"
              : "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400"
          }`}
        >
          {message}
        </div>
      )}

      {/* Save button */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
        >
          {isPending ? "Saving..." : "Save site settings"}
        </button>
      </div>
    </form>
  );
}