import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { connection } from "next/server";

import { getSiteSettings } from "@/lib/admin/settings/service";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}