import Link from "next/link";
import { logout } from "@/app/(auth)/actions";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 text-zinc-950">
      <section className="w-full max-w-xl">
        <p className="text-sm font-medium text-zinc-500">
          {user ? "Signed in as" : "Welcome"}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-normal">
          {user?.email ?? "CV App"}
        </h1>
        <p className="mt-4 text-zinc-600">
          {user
            ? "Supabase auth is active. You are viewing the signed-in home state."
            : "This home page is public. Sign in or create an account when you need access to private features."}
        </p>
        {user ? (
          <form action={logout} className="mt-8">
            <button
              className="h-11 rounded-md border border-zinc-300 bg-white px-4 text-sm font-medium transition hover:bg-zinc-100"
              type="submit"
            >
              Sign out
            </button>
          </form>
        ) : (
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              className="inline-flex h-11 items-center rounded-md bg-zinc-950 px-4 text-sm font-medium text-white transition hover:bg-zinc-800"
              href="/login"
            >
              Sign in
            </Link>
            <Link
              className="inline-flex h-11 items-center rounded-md border border-zinc-300 bg-white px-4 text-sm font-medium transition hover:bg-zinc-100"
              href="/register"
            >
              Create account
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
