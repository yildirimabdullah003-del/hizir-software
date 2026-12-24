import type { Prisma } from "@prisma/client";
import { getSetting, upsertSetting } from "@/features/admin/settings/data";
import {
  applyWorkSettings,
  WORK_SETTING_KEY,
  workSettingsSchema,
  type WorkSettings,
} from "@/lib/work";

/** Paneldeki liste: gizlenenler dahil, sitedeki sırayla. */
export async function listWorkForAdmin() {
  const row = await getSetting(WORK_SETTING_KEY);
  const parsed = workSettingsSchema.safeParse(row?.value);
  return applyWorkSettings(parsed.success ? parsed.data : []);
}

export function saveWorkSettings(value: WorkSettings) {
  return upsertSetting(WORK_SETTING_KEY, value as Prisma.InputJsonValue);
}
