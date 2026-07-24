import { redirect } from "next/navigation";
import { register } from "@/app/(auth)/actions";
import { AuthForm } from "@/components/auth-form";
import { getSafeRedirectPath } from "@/lib/auth/redirect";
import { createClient } from "@/lib/supabase/server";

type RegisterPageProps = {
  searchParams: Promise<{ next?: string | string[] }>;
};

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/");
  }

  const { next } = await searchParams;
  const safeNext = getSafeRedirectPath(next);
  const loginHref = `/login?next=${encodeURIComponent(safeNext)}`;

  return (
    <AuthForm
      action={register}
      alternateHref={loginHref}
      alternateLabel="Already have an account?"
      buttonLabel="Create account"
      mode="register"
      next={safeNext}
      title="Create account"
    />
  );
}
