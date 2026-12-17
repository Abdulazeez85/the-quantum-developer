
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "The Quantum Developer | Full-Stack Software Engineer",
    template: "%s | The Quantum Developer",
  },
  description:
    "The portfolio of The Quantum Developer — a Full-Stack Software Engineer building modern websites, web applications, APIs, and business-focused digital solutions.",
  applicationName: "The Quantum Developer",
  keywords: [
    "Full-Stack Software Engineer",
    "Web Developer",
    "Next.js Developer",
    "React Developer",
    "Software Engineer",
    "The Quantum Developer",
  ],
  openGraph: {
    title: "The Quantum Developer | Full-Stack Software Engineer",
    description:
      "Building modern websites, web applications, and business-focused digital solutions.",
    siteName: "The Quantum Developer",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
