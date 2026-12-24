import { connection } from "next/server";

import { SettingsForm } from "@/components/admin/settings/settings-form";
import { getSiteSettings } from "@/lib/admin/settings/service";

export const metadata = {
  title: "Site Settings | Admin",
};

export default async function AdminSettingsPage() {
  await connection();

  const initialSettings = await getSiteSettings();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          Site Settings
        </h1>

        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Manage your website identity, branding, SEO and footer
          configuration.
        </p>
      </div>

      <SettingsForm initialSettings={initialSettings} />
    </div>
  );
}