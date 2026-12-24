import type { Metadata } from "next";
import { requireSession } from "@/features/admin/auth/session";
import { PasswordForm } from "./password-form";

export const metadata: Metadata = { title: "Hesabım" };

export default async function AdminAccountPage() {
  const auth = await requireSession();

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold tracking-tight">Hesabım</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {auth.name || "Yönetici"} olarak giriş yaptınız. Parolanızı buradan değiştirebilirsiniz.
      </p>
      <PasswordForm />
    </div>
  );
}
