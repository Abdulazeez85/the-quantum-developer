
"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import { updateProfileAction } from "@/app/admin/(dashboard)/profile/actions";

import {
  profileSchema,
  socialLinksSchema,
  type ProfileFormValues,
  type SocialLinksFormValues,
} from "@/lib/admin/profile/validation";

type ProfileFormProps = {
  initialProfile: ProfileFormValues;
  initialSocialLinks: SocialLinkItem[];
};
type SocialLinkItem = SocialLinksFormValues[number] & {
  clientId: string;
};

const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white";

const labelClass =
  "mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300";

export function ProfileForm({
  initialProfile,
  initialSocialLinks,
}: ProfileFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [profile, setProfile] =
    useState<ProfileFormValues>(initialProfile);

  const [socialLinks, setSocialLinks] =
  useState<SocialLinkItem[]>(initialSocialLinks);

  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  function updateProfileField(
    field: keyof ProfileFormValues,
    value: string,
  ) {
    setProfile((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function updateSocialLink(
    index: number,
    field: keyof SocialLinksFormValues[number],
    value: string | number | boolean,
  ) {
    setSocialLinks((current) =>
      current.map((link, linkIndex) =>
        linkIndex === index
          ? { ...link, [field]: value }
          : link,
      ),
    );
  }

  function addSocialLink() {
  setSocialLinks((current) => [
    ...current,
    {
      clientId: crypto.randomUUID(),
      platform: "",
      label: "",
      url: "",
      sortOrder: current.length,
      isActive: true,
    },
  ]);
}
  function removeSocialLink(index: number) {
    setSocialLinks((current) =>
      current
        .filter((_, linkIndex) => linkIndex !== index)
        .map((link, linkIndex) => ({
          ...link,
          sortOrder: linkIndex,
        })),
    );
  }

  function moveSocialLink(index: number, direction: -1 | 1) {
    setSocialLinks((current) => {
      const next = [...current];
      const targetIndex = index + direction;

      if (targetIndex < 0 || targetIndex >= next.length) {
        return current;
      }

      [next[index], next[targetIndex]] = [
        next[targetIndex],
        next[index],
      ];

      return next.map((link, linkIndex) => ({
        ...link,
        sortOrder: linkIndex,
      }));
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setIsSuccess(false);

    const profileResult = profileSchema.safeParse(profile);
    const socialLinksResult = socialLinksSchema.safeParse(socialLinks);

    if (!profileResult.success) {
      setMessage(profileResult.error.issues[0]?.message ?? "Check your profile information.");
      return;
    }

    if (!socialLinksResult.success) {
      setMessage(socialLinksResult.error.issues[0]?.message ?? "Check your social links.");
      return;
    }

    startTransition(async () => {
      try {
        const result = await updateProfileAction({
          profile: profileResult.data,
          socialLinks: socialLinksResult.data,
        });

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
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-950 sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Profile information
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage the personal information displayed on your portfolio.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Display name</label>
            <input
              className={inputClass}
              value={profile.name}
              onChange={(event) => updateProfileField("name", event.target.value)}
              required
            />
          </div>

          <div>
            <label className={labelClass}>Email address</label>
            <input
              type="email"
              className={inputClass}
              value={profile.email ?? ""}
              onChange={(event) => updateProfileField("email", event.target.value)}
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Professional headline</label>
            <input
              className={inputClass}
              value={profile.headline}
              onChange={(event) => updateProfileField("headline", event.target.value)}
              required
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Biography</label>
            <textarea
              className={inputClass}
              rows={6}
              value={profile.bio}
              onChange={(event) => updateProfileField("bio", event.target.value)}
              required
            />
            <p className="mt-1 text-xs text-gray-500">
              A detailed introduction about your work and expertise.
            </p>
          </div>

          <div>
            <label className={labelClass}>Phone number</label>
            <input
              type="tel"
              className={inputClass}
              value={profile.phone ?? ""}
              onChange={(event) => updateProfileField("phone", event.target.value)}
            />
          </div>

          <div>
            <label className={labelClass}>Location</label>
            <input
              className={inputClass}
              value={profile.location ?? ""}
              onChange={(event) => updateProfileField("location", event.target.value)}
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Avatar image URL</label>
            <input
              type="url"
              className={inputClass}
              placeholder="https://..."
              value={profile.avatarUrl ?? ""}
              onChange={(event) => updateProfileField("avatarUrl", event.target.value)}
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Résumé URL</label>
            <input
              type="url"
              className={inputClass}
              placeholder="https://..."
              value={profile.resumeUrl ?? ""}
              onChange={(event) => updateProfileField("resumeUrl", event.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-950 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Social links
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Add and manage the social platforms displayed on your portfolio.
            </p>
          </div>

          <button
            type="button"
            onClick={addSocialLink}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-900"
          >
            + Add social link
          </button>
        </div>

        {socialLinks.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-300 px-4 py-8 text-center dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              No social links added yet.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {socialLinks.map((link, index) => (
  <div
    key={link.clientId}
                className="rounded-lg border border-gray-200 p-4 dark:border-gray-800"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                    Social link {index + 1}
                  </h3>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => moveSocialLink(index, -1)}
                      disabled={index === 0}
                      className="rounded-md border border-gray-300 px-2.5 py-1 text-xs disabled:opacity-40 dark:border-gray-700"
                    >
                      Move up
                    </button>

                    <button
                      type="button"
                      onClick={() => moveSocialLink(index, 1)}
                      disabled={index === socialLinks.length - 1}
                      className="rounded-md border border-gray-300 px-2.5 py-1 text-xs disabled:opacity-40 dark:border-gray-700"
                    >
                      Move down
                    </button>

                    <button
                      type="button"
                      onClick={() => removeSocialLink(index)}
                      className="rounded-md px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Platform</label>
                    <input
                      className={inputClass}
                      placeholder="GitHub"
                      value={link.platform}
                      onChange={(event) =>
                        updateSocialLink(index, "platform", event.target.value)
                      }
                      required
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Display label</label>
                    <input
                      className={inputClass}
                      placeholder="My GitHub profile"
                      value={link.label ?? ""}
                      onChange={(event) =>
                        updateSocialLink(index, "label", event.target.value)
                      }
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass}>Profile URL</label>
                    <input
                      type="url"
                      className={inputClass}
                      placeholder="https://..."
                      value={link.url}
                      onChange={(event) =>
                        updateSocialLink(index, "url", event.target.value)
                      }
                      required
                    />
                  </div>
                </div>

                <label className="mt-4 flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <input
                    type="checkbox"
                    checked={link.isActive}
                    onChange={(event) =>
                      updateSocialLink(index, "isActive", event.target.checked)
                    }
                    className="h-4 w-4 rounded border-gray-300"
                  />
                  Display this link publicly
                </label>
              </div>
            ))}
          </div>
        )}
      </section>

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

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
        >
          {isPending ? "Saving..." : "Save profile"}
        </button>
      </div>
    </form>
  );
}
