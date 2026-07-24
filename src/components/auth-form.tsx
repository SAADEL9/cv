"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import type { AuthFormState } from "@/app/(auth)/actions";

type AuthFormProps = {
  action: (state: AuthFormState, formData: FormData) => Promise<AuthFormState>;
  alternateHref: string;
  alternateLabel: string;
  buttonLabel: string;
  mode: "login" | "register";
  next?: string;
  title: string;
};

const initialState: AuthFormState = {};

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      className="h-11 rounded-md bg-zinc-950 px-4 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-70"
      disabled={pending}
      type="submit"
    >
      {pending ? "Please wait..." : label}
    </button>
  );
}

export function AuthForm({
  action,
  alternateHref,
  alternateLabel,
  buttonLabel,
  mode,
  next = "/",
  title,
}: AuthFormProps) {
  const [state, formAction] = useActionState(action, initialState);
  const isRegister = mode === "register";

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-10 text-zinc-950">
      <section className="w-full max-w-sm">
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="mt-2 text-sm text-zinc-600">
          {alternateLabel}{" "}
          <Link className="font-medium text-zinc-950 underline" href={alternateHref}>
            here
          </Link>
          .
        </p>

        <form action={formAction} className="mt-8 flex flex-col gap-4">
          <input name="next" type="hidden" value={next} />

          {isRegister ? (
            <label className="flex flex-col gap-2 text-sm font-medium">
              Name
              <input
                autoComplete="name"
                className="h-11 rounded-md border border-zinc-300 bg-white px-3 text-base outline-none transition focus:border-zinc-950"
                name="name"
                required
                type="text"
              />
            </label>
          ) : null}

          <label className="flex flex-col gap-2 text-sm font-medium">
            Email
            <input
              autoComplete="email"
              className="h-11 rounded-md border border-zinc-300 bg-white px-3 text-base outline-none transition focus:border-zinc-950"
              name="email"
              required
              type="email"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium">
            Password
            <input
              autoComplete={
                isRegister ? "new-password" : "current-password"
              }
              className="h-11 rounded-md border border-zinc-300 bg-white px-3 text-base outline-none transition focus:border-zinc-950"
              minLength={6}
              name="password"
              required
              type="password"
            />
          </label>

          {isRegister ? (
            <label className="flex flex-col gap-2 text-sm font-medium">
              Confirm password
              <input
                autoComplete="new-password"
                className="h-11 rounded-md border border-zinc-300 bg-white px-3 text-base outline-none transition focus:border-zinc-950"
                minLength={6}
                name="passwordConfirmation"
                required
                type="password"
              />
            </label>
          ) : null}

          {state.error ? (
            <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {state.error}
            </p>
          ) : null}

          {state.message ? (
            <p className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              {state.message}
            </p>
          ) : null}

          <SubmitButton label={buttonLabel} />
        </form>
      </section>
    </main>
  );
}
