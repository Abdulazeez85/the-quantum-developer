
import { connection } from "next/server";

import { ProfileForm } from "@/components/admin/profile/profile-form";
import { getAdminProfile } from "@/lib/admin/profile/service";

export const metadata = {
  title: "Profile Settings | Admin",
};

export default async function AdminProfilePage() {
  await connection();

  const profile = await getAdminProfile();

  const initialProfile = {
    name: profile?.name ?? "The Quantum Developer",
    headline:
      profile?.headline ??
      "Full-Stack Software Engineer building modern digital solutions.",
    bio:
      profile?.bio ??
      "I build modern websites, web applications, APIs, and business-focused digital solutions that help businesses grow.",
    email: profile?.email ?? "",
    phone: profile?.phone ?? "",
    location: profile?.location ?? "",
    avatarUrl: profile?.avatarUrl ?? "",
    resumeUrl: profile?.resumeUrl ?? "",
  };

  const initialSocialLinks = (profile?.socialLinks ?? []).map(
  (link) => ({
    clientId: link.id,
    platform: link.platform,
    label: link.label ?? "",
    url: link.url,
    sortOrder: link.sortOrder,
    isActive: link.isActive,
  }),
);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          Profile Settings
        </h1>

        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Manage your professional profile and social media links.
        </p>
      </div>

      <ProfileForm
        initialProfile={initialProfile}
        initialSocialLinks={initialSocialLinks}
      />
    </div>
  );
}
