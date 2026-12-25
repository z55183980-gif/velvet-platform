"use client";

import { useLocale } from "@/lib/i18n";
import { CREATOR_STUDIO_COPY } from "@/lib/creator-studio-copy";
import { cn } from "@/lib/utils";

const DRAMA_STYLES: Record<string, string> = {
  PUBLISHED: "bg-success/15 text-success border-success/25",
  PENDING: "bg-gold/15 text-gold border-gold/25",
  REJECTED: "bg-danger/15 text-danger border-danger/25",
  OFFLINE: "bg-surface-3 text-ink-subtle border-line",
  DRAFT: "bg-surface-3 text-ink-muted border-line",
};

const TRANSCODE_STYLES: Record<string, string> = {
  READY: "bg-success/15 text-success border-success/25",
  DONE: "bg-success/15 text-success border-success/25",
  COMPLETED: "bg-success/15 text-success border-success/25",
  PROCESSING: "bg-info/15 text-info border-info/25",
  QUEUED: "bg-gold/15 text-gold border-gold/25",
  PENDING: "bg-surface-3 text-ink-muted border-line",
  FAILED: "bg-danger/15 text-danger border-danger/25",
};

export function DramaStatusBadge({ status }: { status?: string | null }) {
  const { locale } = useLocale();
  const c = CREATOR_STUDIO_COPY[locale];
  const key = String(status || "DRAFT").toUpperCase();
  const label = c.statusLabels[key] || key;
  const tone = DRAMA_STYLES[key] || DRAMA_STYLES.DRAFT;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide",
        tone,
      )}
    >
      {label}
    </span>
  );
}

export function TranscodeStatusBadge({ status }: { status?: string | null }) {
  const { locale } = useLocale();
  const c = CREATOR_STUDIO_COPY[locale];
  const key = String(status || "PENDING").toUpperCase();
  const label = c.transcodeLabels[key] || key;
  const tone = TRANSCODE_STYLES[key] || TRANSCODE_STYLES.PENDING;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium",
        tone,
      )}
    >
      {label}
    </span>
  );
}
