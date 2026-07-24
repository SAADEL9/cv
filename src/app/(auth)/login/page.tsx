import { redirect } from "next/navigation";
import { login } from "@/app/(auth)/actions";
import { AuthForm } from "@/components/auth-form";
import { getSafeRedirectPath } from "@/lib/auth/redirect";
import { createClient } from "@/lib/supabase/server";

type LoginPageProps = {
  searchParams: Promise<{ next?: string | string[] }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/");
  }

  const { next } = await searchParams;
  const safeNext = getSafeRedirectPath(next);
  const registerHref = `/register?next=${encodeURIComponent(safeNext)}`;

  return (
    <AuthForm
      action={login}
      alternateHref={registerHref}
      alternateLabel="Need an account?"
      buttonLabel="Sign in"
      mode="login"
      next={safeNext}
      title="Sign in"
    />
  );
}
