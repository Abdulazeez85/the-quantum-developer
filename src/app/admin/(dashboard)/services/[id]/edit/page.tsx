
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { getServiceById } from "@/lib/admin/services/service";
import { ServiceForm } from "@/components/admin/services/service-form";

type EditServicePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditServicePage({
  params,
}: EditServicePageProps) {
  const { id } = await params;

  const service = await getServiceById(id);

  if (!service) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8">
      <div>
        <Link
          href="/admin/services"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition hover:text-zinc-950 dark:hover:text-white"
        >
          <ArrowLeft className="size-4" />
          Back to Services
        </Link>

        <div className="mt-5">
          <p className="text-sm font-medium text-zinc-500">
            WORKSPACE / SERVICES / EDIT
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
            Edit Service
          </h1>

          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Update the details and display settings for{" "}
            <span className="font-medium text-zinc-900 dark:text-white">
              {service.title}
            </span>
            .
          </p>
        </div>
      </div>

      <ServiceForm
        mode="edit"
        serviceId={service.id}
        initialValues={{
          title: service.title,
          slug: service.slug,
          description: service.description,
          icon: service.icon as
            | "code"
            | "ecommerce"
            | "dashboard"
            | "website"
            | "api"
            | "seo"
            | null,
          sortOrder: service.sortOrder,
          isActive: service.isActive,
        }}
      />
    </div>
  );
}
