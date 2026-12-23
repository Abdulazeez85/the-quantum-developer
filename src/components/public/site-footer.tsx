import Link from "next/link";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/#contact" },
];

type SiteFooterProps = {
  siteName: string;
  description: string;
  copyrightText: string;
};

export function SiteFooter({
  siteName,
  description,
  copyrightText,
}: SiteFooterProps) {
  const currentYear = new Date().getFullYear();

  const copyright = copyrightText.replace(
    /\{year\}/g,
    String(currentYear),
  );

  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Link
              href="/"
              className="text-xl font-black tracking-tight text-zinc-950 dark:text-white"
            >
              {siteName}
              <span className="text-indigo-600">.</span>
            </Link>

            <p className="mt-3 max-w-sm text-sm leading-7 text-zinc-600 dark:text-zinc-400">
              {description}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-zinc-600 transition hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-zinc-200 pt-6 dark:border-zinc-800">
          <p className="text-sm text-zinc-500 dark:text-zinc-500">
            {copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}