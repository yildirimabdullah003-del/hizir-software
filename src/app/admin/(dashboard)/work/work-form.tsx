"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUp, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { keepInput } from "@/features/admin/form";
import { saveWork, type SaveWorkState } from "@/features/admin/work/actions";
import { cn } from "@/lib/utils";

type Item = {
  slug: string;
  client: string;
  title: string;
  kind: "client" | "studio";
  cover: string;
  domain: string;
  visible: boolean;
  featured: boolean;
  liveUrl: string;
};

const moveClass =
  "flex size-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-30";

export function WorkForm({ initial }: { initial: Item[] }) {
  const [items, setItems] = useState(initial);
  // Kaydedilen hâl: değişiklik yapılınca "Kaydedildi" yazısı kalkar.
  const [submitted, setSubmitted] = useState<Item[] | null>(null);
  const [state, action, pending] = useActionState<SaveWorkState, FormData>(saveWork, {});

  function patch(slug: string, change: Partial<Item>) {
    setItems((list) => list.map((x) => (x.slug === slug ? { ...x, ...change } : x)));
  }
  function move(index: number, step: 1 | -1) {
    setItems((list) => {
      const next = [...list];
      [next[index], next[index + step]] = [next[index + step], next[index]];
      return next;
    });
  }

  const payload = JSON.stringify(
    items.map(({ slug, visible, featured, liveUrl }) => ({
      slug,
      visible,
      featured,
      liveUrl: liveUrl.trim(),
    }))
  );
  const settled = submitted === items && !pending;

  return (
    <form
      action={action}
      onSubmit={(event) => {
        setSubmitted(items);
        keepInput(action)(event);
      }}
      className="mt-6"
    >
      <input type="hidden" name="work" value={payload} />
      <ol className="space-y-3">
        {items.map((item, i) => (
          <li
            key={item.slug}
            className="rounded-xl border border-border bg-background p-4 sm:p-5"
          >
            <div className="flex items-start gap-4">
              <div
                className={cn(
                  "relative hidden aspect-[16/10] w-32 shrink-0 overflow-hidden rounded-lg bg-muted sm:block",
                  !item.visible && "opacity-40"
                )}
              >
                <Image src={item.cover} alt="" fill sizes="128px" className="object-cover object-top" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-semibold">
                  {i + 1}. {item.client}
                </h2>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {item.title}, {item.kind === "client" ? "müşteri işi" : "stüdyo çalışması"}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={item.visible}
                      onChange={(e) => patch(item.slug, { visible: e.target.checked })}
                      className="size-4 accent-[var(--color-accent)]"
                    />
                    Sitede görünsün
                  </label>
                  <label className={cn("flex items-center gap-2", !item.visible && "opacity-40")}>
                    <input
                      type="checkbox"
                      checked={item.featured}
                      disabled={!item.visible}
                      onChange={(e) => patch(item.slug, { featured: e.target.checked })}
                      className="size-4 accent-[var(--color-accent)]"
                    />
                    Ana sayfada
                  </label>
                </div>
              </div>
              <div className="flex shrink-0 gap-1.5">
                <button
                  type="button"
                  onClick={() => move(i, -1)}
                  disabled={i === 0}
                  aria-label={`${item.client}, ${item.title}: yukarı taşı`}
                  className={moveClass}
                >
                  <ArrowUp className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => move(i, 1)}
                  disabled={i === items.length - 1}
                  aria-label={`${item.client}, ${item.title}: aşağı taşı`}
                  className={moveClass}
                >
                  <ArrowDown className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor={`url-${item.slug}`} className="mb-1 block text-xs font-medium">
                Canlı site adresi
              </label>
              <div className="flex items-center gap-2">
                <input
                  id={`url-${item.slug}`}
                  type="url"
                  value={item.liveUrl}
                  onChange={(e) => patch(item.slug, { liveUrl: e.target.value })}
                  placeholder={`https://${item.domain || "ornek.com"}`}
                  className="w-full min-w-0 rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:border-accent focus-visible:ring-4 focus-visible:ring-accent/15"
                />
                {/^https?:\/\/./.test(item.liveUrl) ? (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.client} sitesini aç`}
                    className={moveClass}
                  >
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
              {!item.liveUrl && item.domain ? (
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Sitede “{item.domain} (yakında)” yazıyor. Site açılınca adresi buraya girin,
                  bağlantı olur.
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>

      <div className="sticky bottom-0 mt-4 flex items-center gap-4 border-t border-border bg-surface py-4">
        <Button type="submit" size="sm" disabled={pending}>
          {pending ? "Kaydediliyor..." : "Kaydet"}
        </Button>
        {settled && state.error ? (
          <p role="alert" className="text-sm text-danger">
            {state.error}
          </p>
        ) : null}
        {settled && state.success ? (
          <p role="status" className="text-sm text-accent">
            Kaydedildi, site güncellendi.
          </p>
        ) : null}
      </div>
    </form>
  );
}
