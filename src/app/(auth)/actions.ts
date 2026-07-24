"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getSafeRedirectPath } from "@/lib/auth/redirect";
import { createClient } from "@/lib/supabase/server";

export type AuthFormState = {
  error?: string;
  message?: string;
};

type AuthCredentials = {
  email: string;
  password: string;
};

type AuthError = {
  error: string;
};

function getAuthErrorMessage(error: { message?: string }) {
  if (error.message === "fetch failed") {
    return "Could not reach Supabase. Check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local, then restart the dev server.";
  }

  return error.message ?? "Authentication failed. Please try again.";
}

function getCredentials(formData: FormData): AuthCredentials | AuthError {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  if (password.length < 6) {
    return { error: "Password must be at least 6 characters." };
  }

  return { email, password };
}

function getRegistrationFields(
  formData: FormData
): (AuthCredentials & { name: string }) | AuthError {
  const credentials = getCredentials(formData);

  if ("error" in credentials) {
    return credentials;
  }

  const name = String(formData.get("name") ?? "").trim();
  const passwordConfirmation = String(
    formData.get("passwordConfirmation") ?? ""
  );

  if (!name) {
    return { error: "Name is required." };
  }

  if (credentials.password !== passwordConfirmation) {
    return { error: "Passwords do not match." };
  }

  return { ...credentials, name };
}

export async function login(
  _state: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const credentials = getCredentials(formData);

  if ("error" in credentials) {
    return { error: credentials.error };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(credentials);

  if (error) {
    return { error: getAuthErrorMessage(error) };
  }

  redirect(getSafeRedirectPath(formData.get("next")));
}

export async function register(
  _state: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const registrationFields = getRegistrationFields(formData);

  if ("error" in registrationFields) {
    return { error: registrationFields.error };
  }

  const headersList = await headers();
  const host = headersList.get("host");
  const protocol = headersList.get("x-forwarded-proto") ?? "http";
  const origin = headersList.get("origin") ?? (host ? `${protocol}://${host}` : "");
  const next = getSafeRedirectPath(formData.get("next"));
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signUp({
    email: registrationFields.email,
    password: registrationFields.password,
    options: {
      emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}`,
      data: {
        name: registrationFields.name,
      },
    },
  });

  if (error) {
    return { error: getAuthErrorMessage(error) };
  }

  if (data.session) {
    redirect(next);
  }

  return { message: "Check your email to confirm your account." };
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
