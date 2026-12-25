"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Film, Send, Trash2, Upload } from "lucide-react";
import { useLocale } from "@/lib/i18n";
import { CREATOR_STUDIO_COPY } from "@/lib/creator-studio-copy";
import { buttonVariants } from "@/components/ui/button";
import { creatorApi } from "@/lib/creator-api";
import { formatApiError, useToast } from "@/components/toast";
import {
  DramaStatusBadge,
  TranscodeStatusBadge,
} from "@/components/creator/creator-status-badge";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";

export default function CreatorWorkDetailPage() {
  const params = useParams();
  const id = String(params?.id || "");
  const { t, locale } = useLocale();
  const c = CREATOR_STUDIO_COPY[locale];
  const toast = useToast();
  const [drama, setDrama] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [deleteEpId, setDeleteEpId] = useState<string | null>(null);

  const fail = useCallback(
    (e: unknown, fallback: string) => {
      const msg = formatApiError(e, fallback);
      setErr(msg);
      toast.error(msg);
    },
    [toast],
  );

  const reload = useCallback(async () => {
    if (!id) return;
    setErr(null);
    try {
      const list = await creatorApi<any[]>("/dramas");
      const found = (list || []).find((d) => String(d.id) === id) || null;
      setDrama(found);
    } catch (e: unknown) {
      fail(e, "error");
    }
  }, [id, fail]);

  useEffect(() => {
    void reload();
  }, [reload]);

  async function submitReview() {
    setBusy(true);
    try {
      await creatorApi(`/dramas/${id}/submit-review`, { method: "POST", body: "{}" });
      track("submit_drama", { dramaId: id });
      await reload();
    } catch (e: unknown) {
      fail(e, "submit failed");
    } finally {
      setBusy(false);
    }
  }

  async function confirmRemoveEpisode() {
    if (!deleteEpId) return;
    setBusy(true);
    try {
      await creatorApi(`/episodes/${deleteEpId}`, { method: "DELETE" });
      setDeleteEpId(null);
      await reload();
    } catch (e: unknown) {
      fail(e, "delete ep failed");
    } finally {
      setBusy(false);
    }
  }

  if (!drama && !err) {
    return <p className="text-body-sm text-ink-muted">{t("common.loading")}</p>;
  }

  if (!drama) {
    return (
      <div className="rounded-2xl border border-line bg-surface p-8 text-center">
        <p className="text-body text-ink-muted">{t("creator.notFoundWork")}</p>
        <Link
          href="/creator/works"
          className={cn(buttonVariants({ variant: "secondary", size: "sm" }), "mt-4 inline-flex")}
        >
          {t("creator.backWorks")}
        </Link>
      </div>
    );
  }

  const episodes = drama.episodes || [];

  return (
    <div className="space-y-6">
      <Link
        href="/creator/works"
        className="inline-flex items-center gap-1.5 text-body-sm text-ink-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        <span>{t("creator.backWorks")}</span>
      </Link>

      <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-h3 font-bold text-ink">{drama.titleEn}</h2>
            <DramaStatusBadge status={drama.status} />
          </div>
          {drama.titleZh && drama.titleZh !== drama.titleEn ? (
            <p className="mt-1 text-body-sm text-ink-muted">{drama.titleZh}</p>
          ) : null}
          <p className="mt-2 text-caption text-ink-subtle">
            {episodes.length} {c.episodesUnit} · {drama.slug}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href={`/creator/upload?dramaId=${id}`}
            className={buttonVariants({ variant: "primary", size: "sm" })}
          >
            <Upload className="h-4 w-4" aria-hidden />
            <span>{t("creator.addEpisodes")}</span>
          </Link>
          {drama.status === "DRAFT" && (
            <button
              type="button"
              disabled={busy}
              className={buttonVariants({ variant: "secondary", size: "sm" })}
              onClick={() => void submitReview()}
            >
              <Send className="h-3.5 w-3.5" aria-hidden />
              <span>{t("creator.submitReview")}</span>
            </button>
          )}
        </div>
      </section>

      {err && (
        <p
          role="alert"
          className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-body-sm text-danger"
        >
          {err}
        </p>
      )}

      <section>
        <h3 className="text-h4 font-semibold text-ink">{t("creator.episodeStatus")}</h3>
        {episodes.length === 0 ? (
          <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-surface px-6 py-12 text-center">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-surface-2 text-ink-subtle">
              <Film className="h-5 w-5" aria-hidden />
            </span>
            <p className="mt-3 text-body-sm font-medium text-ink">{t("creator.emptyEpisodes")}</p>
            <p className="mt-1 max-w-md text-caption text-ink-subtle">{c.detailNoEpisodesDesc}</p>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
            {episodes.map((ep: any) => (
              <li
                key={String(ep.id)}
                className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-9 w-11 shrink-0 place-items-center rounded-lg bg-surface-2 text-caption font-bold tabular-nums text-ink">
                    EP {String(ep.episodeNumber).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-body-sm font-medium text-ink">
                      {ep.title || `Episode ${ep.episodeNumber}`}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2 text-caption text-ink-subtle">
                      <span
                        className={cn(
                          "rounded px-1.5 py-0.5 text-[11px] font-medium",
                          ep.isFree
                            ? "bg-success/15 text-success"
                            : "bg-gold-soft text-gold",
                        )}
                      >
                        {ep.isFree
                          ? c.detailFreeTag
                          : c.detailPaidTag.replace("{credits}", String(ep.priceCredits ?? 0))}
                      </span>
                      <span className="truncate max-w-[260px]">
                        {ep.hlsUrl || ep.originalUrl || "—"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <TranscodeStatusBadge status={ep.transcodeStatus} />
                  {drama.status === "DRAFT" && (
                    <button
                      type="button"
                      disabled={busy}
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "sm" }),
                        "text-danger hover:bg-danger/10 hover:text-danger",
                      )}
                      onClick={() => setDeleteEpId(String(ep.id))}
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden />
                      <span>{t("creator.delete")}</span>
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {deleteEpId && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setDeleteEpId(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-line-strong bg-surface p-6 shadow-3"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-h4 font-semibold text-ink">{c.confirmDeleteEpTitle}</h3>
            <p className="mt-2 text-body-sm text-ink-muted">{c.confirmDeleteEpDesc}</p>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                className={buttonVariants({ variant: "secondary", size: "sm" })}
                onClick={() => setDeleteEpId(null)}
              >
                {c.confirmModalCancel}
              </button>
              <button
                type="button"
                disabled={busy}
                className={cn(
                  buttonVariants({ variant: "primary", size: "sm" }),
                  "bg-danger hover:bg-danger/90",
                )}
                onClick={() => void confirmRemoveEpisode()}
              >
                {c.confirmDeleteAction}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
