"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Film,
  Pencil,
  Plus,
  Search,
  Send,
  Trash2,
  Upload,
  X,
  EyeOff,
} from "lucide-react";
import { useLocale } from "@/lib/i18n";
import { CREATOR_STUDIO_COPY } from "@/lib/creator-studio-copy";
import { buttonVariants } from "@/components/ui/button";
import { creatorApi } from "@/lib/creator-api";
import { formatApiError, useToast } from "@/components/toast";
import { DramaStatusBadge } from "@/components/creator/creator-status-badge";
import { track } from "@/lib/track";
import { cn, mediaUrl } from "@/lib/utils";

type StatusFilter = "ALL" | "DRAFT" | "PENDING" | "PUBLISHED" | "REJECTED" | "OFFLINE";

function CreatorWorksInner() {
  const router = useRouter();
  const search = useSearchParams();
  const { t, locale } = useLocale();
  const c = CREATOR_STUDIO_COPY[locale];
  const toast = useToast();

  const [dramas, setDramas] = useState<any[]>([]);
  const [filter, setFilter] = useState<StatusFilter>("ALL");
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const [createOpen, setCreateOpen] = useState(false);
  const [titleEn, setTitleEn] = useState("");
  const [titleZh, setTitleZh] = useState("");

  const [editTarget, setEditTarget] = useState<any | null>(null);
  const [editTitle, setEditTitle] = useState("");

  const [confirmAction, setConfirmAction] = useState<
    { kind: "delete" | "offline"; drama: any } | null
  >(null);

  const fail = useCallback(
    (e: unknown, fallback: string) => {
      const msg = formatApiError(e, fallback);
      setErr(msg);
      toast.error(msg);
    },
    [toast],
  );

  const reload = useCallback(async () => {
    setErr(null);
    try {
      const list = await creatorApi<any[]>("/dramas");
      setDramas(list || []);
    } catch (e: unknown) {
      fail(e, "error");
    }
  }, [fail]);

  useEffect(() => {
    void reload();
  }, [reload]);

  useEffect(() => {
    if (search.get("new") === "1") {
      setCreateOpen(true);
    }
  }, [search]);

  function closeCreateModal() {
    setCreateOpen(false);
    if (search.get("new") === "1") {
      router.replace("/creator/works");
    }
  }

  async function createDrama() {
    if (!titleEn.trim()) return;
    setBusy(true);
    try {
      await creatorApi("/dramas", {
        method: "POST",
        body: JSON.stringify({
          titleEn: titleEn.trim(),
          titleZh: titleZh.trim() || titleEn.trim(),
        }),
      });
      track("create_drama", {});
      setTitleEn("");
      setTitleZh("");
      closeCreateModal();
      await reload();
    } catch (e: unknown) {
      fail(e, "create failed");
    } finally {
      setBusy(false);
    }
  }

  async function submitReview(id: string) {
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

  async function saveEdit() {
    if (!editTarget || !editTitle.trim()) return;
    setBusy(true);
    try {
      await creatorApi(`/dramas/${editTarget.id}`, {
        method: "PATCH",
        body: JSON.stringify({ titleEn: editTitle.trim() }),
      });
      setEditTarget(null);
      setEditTitle("");
      await reload();
    } catch (e: unknown) {
      fail(e, "update failed");
    } finally {
      setBusy(false);
    }
  }

  async function runConfirmedAction() {
    if (!confirmAction) return;
    const { kind, drama } = confirmAction;
    setBusy(true);
    try {
      if (kind === "delete") {
        await creatorApi(`/dramas/${drama.id}`, { method: "DELETE" });
      } else {
        await creatorApi(`/dramas/${drama.id}/offline`, { method: "POST", body: "{}" });
      }
      setConfirmAction(null);
      await reload();
    } catch (e: unknown) {
      fail(e, kind === "delete" ? "delete failed" : "offline failed");
    } finally {
      setBusy(false);
    }
  }

  const counts = useMemo(() => {
    const map: Record<StatusFilter, number> = {
      ALL: dramas.length,
      DRAFT: 0,
      PENDING: 0,
      PUBLISHED: 0,
      REJECTED: 0,
      OFFLINE: 0,
    };
    for (const d of dramas) {
      const st = String(d.status || "DRAFT").toUpperCase() as StatusFilter;
      if (st in map) map[st] += 1;
    }
    return map;
  }, [dramas]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dramas.filter((d) => {
      const st = String(d.status || "DRAFT").toUpperCase();
      if (filter !== "ALL" && st !== filter) return false;
      if (!q) return true;
      return (
        String(d.titleEn || "").toLowerCase().includes(q) ||
        String(d.titleZh || "").toLowerCase().includes(q) ||
        String(d.slug || "").toLowerCase().includes(q)
      );
    });
  }, [dramas, filter, query]);

  const filterTabs: Array<{ key: StatusFilter; label: string }> = [
    { key: "ALL", label: c.filterAll },
    { key: "DRAFT", label: c.filterDraft },
    { key: "PENDING", label: c.filterPending },
    { key: "PUBLISHED", label: c.filterPublished },
    { key: "REJECTED", label: c.filterRejected },
    { key: "OFFLINE", label: c.filterOffline },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-h3 font-semibold text-ink">{t("creator.worksTitle")}</h2>
        </div>
        <button
          type="button"
          className={buttonVariants({ variant: "primary", size: "sm" })}
          onClick={() => setCreateOpen(true)}
        >
          <Plus className="h-4 w-4" aria-hidden />
          <span>{c.newDramaBtn}</span>
        </button>
      </div>

      {err && (
        <p
          role="alert"
          className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-body-sm text-danger"
        >
          {err}
        </p>
      )}

      {/* Filter Tabs + Search */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {filterTabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-caption font-medium transition-colors",
                  active
                    ? "border-brand/50 bg-brand-soft text-brand"
                    : "border-line bg-surface text-ink-muted hover:text-ink",
                )}
              >
                {tab.label} ({counts[tab.key]})
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={c.worksSearchPlaceholder}
            className="w-full rounded-xl border border-line bg-surface py-2 pl-9 pr-3 text-body-sm text-ink placeholder:text-ink-subtle focus:border-brand focus:outline-none"
          />
        </div>
      </div>

      {/* Drama Cards */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-surface px-6 py-14 text-center">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-surface-2 text-ink-subtle">
            <Film className="h-6 w-6" aria-hidden />
          </span>
          <p className="mt-4 text-body font-semibold text-ink">{c.noWorksYet}</p>
          <p className="mt-1 max-w-sm text-body-sm text-ink-muted">{c.noWorksDesc}</p>
          <button
            type="button"
            className={cn(buttonVariants({ variant: "primary", size: "sm" }), "mt-5")}
            onClick={() => setCreateOpen(true)}
          >
            <Plus className="h-4 w-4" aria-hidden />
            <span>{c.newDramaBtn}</span>
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((d) => {
            const cover = d.coverUrl ? mediaUrl(d.coverUrl) : "";
            const isEditable = d.status === "DRAFT" || d.status === "REJECTED";
            return (
              <article
                key={String(d.id)}
                className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-line-strong sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="h-20 w-14 shrink-0 overflow-hidden rounded-xl border border-line bg-surface-2">
                    {cover ? (
                      <img
                        src={cover}
                        alt={d.titleEn || ""}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="grid h-full w-full place-items-center text-ink-subtle">
                        <Film className="h-5 w-5" aria-hidden />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate text-body font-semibold text-ink">{d.titleEn}</h3>
                      <DramaStatusBadge status={d.status} />
                    </div>
                    {d.titleZh && d.titleZh !== d.titleEn ? (
                      <p className="mt-0.5 truncate text-body-sm text-ink-muted">{d.titleZh}</p>
                    ) : null}
                    <p className="mt-1.5 text-caption text-ink-subtle">
                      {d._count?.episodes ?? 0} {c.episodesUnit} · {d.slug}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/creator/works/${d.id}`}
                    className={buttonVariants({ variant: "secondary", size: "sm" })}
                  >
                    {t("creator.manage")}
                  </Link>
                  {isEditable && (
                    <Link
                      href={`/creator/upload?dramaId=${d.id}`}
                      className={buttonVariants({ variant: "ghost", size: "sm" })}
                    >
                      <Upload className="h-3.5 w-3.5" aria-hidden />
                      <span>{c.uploadAction}</span>
                    </Link>
                  )}
                  <button
                    type="button"
                    disabled={busy}
                    className={buttonVariants({ variant: "ghost", size: "sm" })}
                    onClick={() => {
                      setEditTarget(d);
                      setEditTitle(d.titleEn || "");
                    }}
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden />
                    <span>{t("creator.edit")}</span>
                  </button>
                  {d.status === "DRAFT" && (
                    <>
                      <button
                        type="button"
                        disabled={busy}
                        className={buttonVariants({ variant: "primary", size: "sm" })}
                        onClick={() => void submitReview(String(d.id))}
                      >
                        <Send className="h-3.5 w-3.5" aria-hidden />
                        <span>{t("creator.submitReview")}</span>
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        className={cn(
                          buttonVariants({ variant: "ghost", size: "sm" }),
                          "text-danger hover:bg-danger/10 hover:text-danger",
                        )}
                        onClick={() => setConfirmAction({ kind: "delete", drama: d })}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden />
                        <span>{t("creator.delete")}</span>
                      </button>
                    </>
                  )}
                  {d.status === "PUBLISHED" && (
                    <button
                      type="button"
                      disabled={busy}
                      className={buttonVariants({ variant: "ghost", size: "sm" })}
                      onClick={() => setConfirmAction({ kind: "offline", drama: d })}
                    >
                      <EyeOff className="h-3.5 w-3.5" aria-hidden />
                      <span>{t("creator.offline")}</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Create Drama Modal */}
      {createOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={closeCreateModal}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-line-strong bg-surface p-6 shadow-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeCreateModal}
              aria-label={t("common.close")}
              className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full text-ink-subtle hover:bg-surface-2 hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="text-h4 font-semibold text-ink">{c.createModalTitle}</h3>
            <p className="mt-1 text-body-sm text-ink-muted">{c.createModalDesc}</p>

            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="new-drama-en" className="mb-1.5 block text-caption font-medium text-ink-muted">
                  {c.primaryTitleLabel}
                </label>
                <input
                  id="new-drama-en"
                  autoFocus
                  className="w-full rounded-xl border border-line bg-base px-3.5 py-2.5 text-body-sm text-ink placeholder:text-ink-subtle focus:border-brand focus:outline-none"
                  placeholder={c.primaryTitlePlaceholder}
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="new-drama-zh" className="mb-1.5 block text-caption font-medium text-ink-muted">
                  {c.zhTitleLabel}
                </label>
                <input
                  id="new-drama-zh"
                  className="w-full rounded-xl border border-line bg-base px-3.5 py-2.5 text-body-sm text-ink placeholder:text-ink-subtle focus:border-brand focus:outline-none"
                  placeholder={c.zhTitlePlaceholder}
                  value={titleZh}
                  onChange={(e) => setTitleZh(e.target.value)}
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                className={buttonVariants({ variant: "secondary", size: "sm" })}
                onClick={closeCreateModal}
              >
                {c.confirmModalCancel}
              </button>
              <button
                type="button"
                disabled={busy || !titleEn.trim()}
                className={buttonVariants({ variant: "primary", size: "sm" })}
                onClick={() => void createDrama()}
              >
                {busy ? c.creating : t("creator.createDraft")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rename Modal */}
      {editTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setEditTarget(null)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-line-strong bg-surface p-6 shadow-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setEditTarget(null)}
              aria-label={t("common.close")}
              className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full text-ink-subtle hover:bg-surface-2 hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="text-h4 font-semibold text-ink">{c.editModalTitle}</h3>
            <div className="mt-4">
              <label htmlFor="edit-drama-en" className="mb-1.5 block text-caption font-medium text-ink-muted">
                {c.primaryTitleLabel}
              </label>
              <input
                id="edit-drama-en"
                autoFocus
                className="w-full rounded-xl border border-line bg-base px-3.5 py-2.5 text-body-sm text-ink focus:border-brand focus:outline-none"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
            </div>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                className={buttonVariants({ variant: "secondary", size: "sm" })}
                onClick={() => setEditTarget(null)}
              >
                {c.confirmModalCancel}
              </button>
              <button
                type="button"
                disabled={busy || !editTitle.trim()}
                className={buttonVariants({ variant: "primary", size: "sm" })}
                onClick={() => void saveEdit()}
              >
                {c.saveChanges}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Delete / Offline Modal */}
      {confirmAction && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setConfirmAction(null)}
        >
          <div
            className="relative w-full max-w-sm rounded-2xl border border-line-strong bg-surface p-6 shadow-3"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-h4 font-semibold text-ink">
              {confirmAction.kind === "delete" ? c.confirmDeleteTitle : c.confirmOfflineTitle}
            </h3>
            <p className="mt-2 text-body-sm text-ink-muted">
              {confirmAction.kind === "delete" ? c.confirmDeleteDesc : c.confirmOfflineDesc}
            </p>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                className={buttonVariants({ variant: "secondary", size: "sm" })}
                onClick={() => setConfirmAction(null)}
              >
                {c.confirmModalCancel}
              </button>
              <button
                type="button"
                disabled={busy}
                className={cn(
                  buttonVariants({ variant: "primary", size: "sm" }),
                  confirmAction.kind === "delete" && "bg-danger hover:bg-danger/90",
                )}
                onClick={() => void runConfirmedAction()}
              >
                {confirmAction.kind === "delete" ? c.confirmDeleteAction : c.confirmOfflineAction}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CreatorWorksPage() {
  return (
    <Suspense fallback={null}>
      <CreatorWorksInner />
    </Suspense>
  );
}
