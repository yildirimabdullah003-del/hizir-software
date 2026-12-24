import type { SubmissionStatus } from "@prisma/client";
import { cn } from "@/lib/utils";

export const STATUS_LABELS: Record<SubmissionStatus, string> = {
  NEW: "Yeni",
  IN_PROGRESS: "İlgileniliyor",
  RESOLVED: "Sonuçlandı",
  SPAM: "Spam",
};

const STATUS_STYLES: Record<SubmissionStatus, string> = {
  NEW: "bg-accent/10 text-accent",
  IN_PROGRESS: "bg-warning/10 text-warning",
  RESOLVED: "bg-muted text-muted-foreground",
  SPAM: "bg-danger/10 text-danger",
};

export function StatusBadge({ status }: { status: SubmissionStatus }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
        STATUS_STYLES[status]
      )}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
