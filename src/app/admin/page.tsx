import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { LogoutButton } from "./logout-button";


export const instant = false;
export default async function AdminPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/admin/login");
  }

  if (session.user.role !== "admin") {
    redirect("/");
  }

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-12 dark:bg-zinc-950">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-medium text-zinc-500">
          THE QUANTUM DEVELOPER
        </p>

        <h1 className="mt-4 text-3xl font-bold text-zinc-950 dark:text-white">
          Admin Dashboard
        </h1>

        <p className="mt-3 text-zinc-600 dark:text-zinc-400">
          Welcome, {session.user.name}.
        </p>

        <div className="mt-6">
          <LogoutButton />
        </div>

        <div className="mt-10 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
            Authentication successful
          </h2>

          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Your administrator session has been verified on the server.
          </p>
        </div>
      </div>
    </main>
  );
}