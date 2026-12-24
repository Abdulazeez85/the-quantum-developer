"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/#contact" },
];

type SiteHeaderProps = {
  siteName: string;
  tagline: string;
  logoUrl: string;
};

export function SiteHeader({
  siteName,
  tagline,
  logoUrl,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/85 backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/85">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          aria-label={`${siteName} home`}
          className="flex items-center gap-3"
          onClick={() => setMenuOpen(false)}
        >
          {logoUrl ? (
            <Image
              src={logoUrl}
              alt={`${siteName} logo`}
              width={44}
              height={44}
              className="h-11 w-auto object-contain"
              unoptimized
            />
          ) : (
            <span className="text-xl font-black tracking-tight text-zinc-950 dark:text-white">
              {siteName}
              <span className="text-indigo-600">.</span>
            </span>
          )}

          <span className="sr-only">{tagline}</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-600 transition hover:text-indigo-600 dark:text-zinc-300 dark:hover:text-indigo-400"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/#contact"
          className="hidden rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400 md:inline-flex"
        >
          Lets Talk
        </Link>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-900 dark:border-zinc-700 dark:text-white md:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-zinc-200 bg-white px-5 py-5 dark:border-zinc-800 dark:bg-zinc-950 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-5">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-zinc-700 dark:text-zinc-200"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}