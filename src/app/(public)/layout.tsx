
import type { Metadata } from "next";
import { connection } from "next/server";

import { SiteHeader } from "@/components/public/site-header";
import { SiteFooter } from "@/components/public/site-footer";
import { getSiteSettings } from "@/lib/admin/settings/service";

export async function generateMetadata(): Promise<Metadata> {
  await connection();

  const settings = await getSiteSettings();

  const siteName = settings.general.siteName;
  const title = settings.seo.defaultTitle;
  const description = settings.seo.metaDescription;

  const keywords = settings.seo.keywords
    .split(",")
    .map((keyword) => keyword.trim())
    .filter(Boolean);

  const openGraphImage = settings.seo.openGraphImageUrl;

  return {
    title: {
      default: title,
      template: `%s | ${siteName}`,
    },
    description,
    applicationName: siteName,
    keywords,
    icons: settings.branding.faviconUrl
      ? {
          icon: settings.branding.faviconUrl,
        }
      : undefined,
    openGraph: {
      title,
      description,
      siteName,
      type: "website",
      ...(openGraphImage
        ? {
            images: [openGraphImage],
          }
        : {}),
    },
  };
}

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
