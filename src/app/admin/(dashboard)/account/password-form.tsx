"use client";

import { useActionState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { keepInput } from "@/features/admin/form";
import { changePassword, type ChangePasswordState } from "@/features/admin/users/actions";

const inputClass =
  "w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:border-accent focus-visible:ring-4 focus-visible:ring-accent/15";

const FIELDS = [
  { name: "current", label: "Şu anki parola", autoComplete: "current-password", minLength: 1 },
  { name: "next", label: "Yeni parola (en az 10 karakter)", autoComplete: "new-password", minLength: 10 },
  { name: "repeat", label: "Yeni parola, tekrar", autoComplete: "new-password", minLength: 10 },
];

export function PasswordForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState<ChangePasswordState, FormData>(
    changePassword,
    {}
  );

  useEffect(() => {
    if (state.success) formRef.current?.reset();
  }, [state]);

  return (
    <form
      ref={formRef}
      action={action}
      onSubmit={keepInput(action)}
      className="mt-6 space-y-4 rounded-xl border border-border bg-background p-5 sm:p-6"
    >
      {FIELDS.map((f) => (
        <div key={f.name}>
          <label htmlFor={f.name} className="mb-1 block text-xs font-medium">
            {f.label}
          </label>
          <input
            id={f.name}
            name={f.name}
            type="password"
            required
            minLength={f.minLength}
            autoComplete={f.autoComplete}
            className={inputClass}
          />
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="sm" disabled={pending}>
          {pending ? "Değiştiriliyor..." : "Parolayı değiştir"}
        </Button>
        {state.error ? (
          <p role="alert" className="text-sm text-danger">
            {state.error}
          </p>
        ) : null}
        {state.success ? (
          <p role="status" className="text-sm text-accent">
            Parolanız değişti.
          </p>
        ) : null}
      </div>
    </form>
  );
}
