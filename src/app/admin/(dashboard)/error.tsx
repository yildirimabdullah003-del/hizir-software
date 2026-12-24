"use client";

import { Button } from "@/components/ui/button";

/** Bir bölüm açılamazsa menü yerinde kalır, yalnızca içerik alanı bu notu gösterir. */
export default function DashboardError() {
  return (
    <div className="max-w-xl rounded-xl border border-border bg-background p-6">
      <h1 className="text-lg font-semibold">Bu bölüm şu an açılamadı</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Veritabanı bir süre kullanılmayınca uykuya geçer ve ilk istekte geç yanıt verebilir.
        Birkaç saniye sonra tekrar deneyin. Kayıtlı bilgileriniz duruyor.
      </p>
      <Button size="sm" className="mt-5" onClick={() => window.location.reload()}>
        Tekrar dene
      </Button>
    </div>
  );
}
