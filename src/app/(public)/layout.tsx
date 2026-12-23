import { connection } from "next/server";

import { SiteHeader } from "@/components/public/site-header";
import { SiteFooter } from "@/components/public/site-footer";
import { getSiteSettings } from "@/lib/admin/settings/service";

export default async function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await connection();

  const settings = await getSiteSettings();

  return (
    <>
      <SiteHeader
        siteName={settings.general.siteName}
        tagline={settings.general.tagline}
        logoUrl={settings.branding.logoUrl}
      />

      <main className="min-h-screen flex-1">
        {children}
      </main>

      <SiteFooter
        siteName={settings.general.siteName}
        description={settings.footer.description}
        copyrightText={settings.footer.copyrightText}
      />
    </>
  );
}