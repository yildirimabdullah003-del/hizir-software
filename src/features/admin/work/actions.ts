"use server";

import { revalidatePath } from "next/cache";
import { getCodeWork } from "@/content/work";
import { requireRole } from "@/features/admin/auth/session";
import { isPreviewMode, PREVIEW_WRITE_MESSAGE } from "@/features/admin/preview";
import { workSettingsSchema } from "@/lib/work";
import { saveWorkSettings } from "./data";

export type SaveWorkState = { error?: string; success?: boolean };

/** İşlerin sırası, görünürlüğü ve canlı bağlantısı. Tüm site yeniden doğrulanır. */
export async function saveWork(_prev: SaveWorkState, formData: FormData): Promise<SaveWorkState> {
  await requireRole("ADMIN");

  let raw: unknown;
  try {
    raw = JSON.parse(String(formData.get("work") ?? ""));
  } catch {
    return { error: "Liste okunamadı. Sayfayı yenileyip tekrar deneyin." };
  }
  const parsed = workSettingsSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const known = new Set(getCodeWork().map((w) => w.slug));
  const settings = parsed.data.filter((s) => known.has(s.slug));
  if (!settings.some((s) => s.visible && s.featured)) {
    return { error: "Ana sayfada en az bir iş görünmeli." };
  }
  if (isPreviewMode()) return { error: PREVIEW_WRITE_MESSAGE };

  await saveWorkSettings(settings);
  revalidatePath("/", "layout");
  return { success: true };
}
