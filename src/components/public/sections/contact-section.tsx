import { ContactForm } from "@/components/public/contact-form";
import {
  ArrowUpRight,
  Globe,
  Mail,
  MapPin,
} from "lucide-react";

type SocialLink = {
  id: string;
  platform: string;
  label: string | null;
  url: string;
};

type ContactSectionProps = {
  email: string | null;
  location: string | null;
  socialLinks: SocialLink[];
};

export function ContactSection({
  email,
  location,
  socialLinks,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="bg-zinc-50 py-24 dark:bg-zinc-900/40 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400">
              Get in touch
            </p>

            <h2 className="mt-5 text-4xl font-black tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
              Have a project in mind?
              <span className="mt-2 block text-indigo-600">
                Let&apos;s build something great.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-zinc-600 dark:text-zinc-400">
              Whether you need a business website, a web application, or a
              custom digital solution, I would love to hear about your ideas.
              Let&apos;s discuss how we can bring them to life.
            </p>

            {email && (
              <a
                href={`mailto:${email}`}
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-zinc-950 px-7 py-4 text-sm font-semibold text-white transition hover:bg-indigo-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400"
              >
                <Mail size={18} />
                Start a conversation
                <ArrowUpRight size={17} />
              </a>
            )}
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 sm:p-10">
            <h3 className="text-2xl font-bold text-zinc-950 dark:text-white">
              Contact information
            </h3>

            <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
              Reach out directly or connect with me through my social
              platforms.
            </p>

            <div className="mt-9 space-y-6">
              {email && (
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <Mail size={20} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                      Email
                    </p>
                    <a
                      href={`mailto:${email}`}
                      className="mt-1 break-all text-sm text-zinc-600 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400"
                    >
                      {email}
                    </a>
                  </div>
                </div>
              )}

              {location && (
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    <MapPin size={20} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                      Location
                    </p>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                      {location}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {socialLinks.length > 0 && (
              <div className="mt-10 border-t border-zinc-200 pt-8 dark:border-zinc-800">
                <p className="text-sm font-semibold text-zinc-950 dark:text-white">
                  Find me online
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label ?? social.platform}
                      className="inline-flex items-center gap-2 rounded-full border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-zinc-700 dark:text-zinc-300 dark:hover:text-indigo-400"
                    >
                      <Globe size={16} />
                      {social.label ?? social.platform}
                      <ArrowUpRight size={14} />
                    </a>
                  ))}
                </div>
              </div>
            )}
                        <div className="mt-10 border-t border-zinc-200 pt-8 dark:border-zinc-800">
              <h4 className="text-xl font-bold text-zinc-950 dark:text-white">
                Send me a message
              </h4>

              <p className="mt-2 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                Have a question or project idea? Fill out the form and
I&apos;ll get back to you.              </p>

              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>

        <p className="mt-16 text-center text-sm text-zinc-500 dark:text-zinc-500">
          Looking forward to hearing from you.
        </p>
      </div>
    </section>
  );
}
