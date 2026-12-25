"use client";

import { Suspense, useCallback, useEffect, useState, type DragEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  ChevronDown,
  CloudUpload,
  Film,
  Info,
  Loader2,
  Plus,
} from "lucide-react";
import { useLocale } from "@/lib/i18n";
import { CREATOR_STUDIO_COPY } from "@/lib/creator-studio-copy";
import { buttonVariants } from "@/components/ui/button";
import { creatorApi, creatorUploadVideo } from "@/lib/creator-api";
import { formatApiError, useToast } from "@/components/toast";
import { ZaiDramaPromoCard } from "@/components/creator/zaidrama-promo-card";
import { cn } from "@/lib/utils";

function CreatorUploadInner() {
  const search = useSearchParams();
  const { t, locale } = useLocale();
  const c = CREATOR_STUDIO_COPY[locale];
  const toast = useToast();

  const [dramas, setDramas] = useState<any[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [epDramaId, setEpDramaId] = useState("");
  const [epNo, setEpNo] = useState("1");
  const [epPrice, setEpPrice] = useState("10");
  const [epHls, setEpHls] = useState("");
  const [uploadedName, setUploadedName] = useState<string | null>(null);
  const [uploadBusy, setUploadBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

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
      const editable = (list || []).filter((d) => d.status === "DRAFT" || d.status === "REJECTED");
      setDramas(editable);
      const q = search.get("dramaId") || "";
      const target =
        (q && editable.find((d) => String(d.id) === q)) ||
        (editable.length === 1 ? editable[0] : null);
      if (target) {
        setEpDramaId(String(target.id));
        const maxEpisode = Math.max(
          0,
          ...((target.episodes || []).map((ep: any) => Number(ep.episodeNumber) || 0)),
        );
        setEpNo(String(maxEpisode + 1));
      }
    } catch (e: unknown) {
      fail(e, "error");
    } finally {
      setLoaded(true);
    }
  }, [fail, search]);

  useEffect(() => {
    void reload();
  }, [reload]);

  async function onUploadFile(file: File | null) {
    if (!file) return;
    setUploadBusy(true);
    setUploadedName(file.name);
    setErr(null);
    try {
      const { relativePath } = await creatorUploadVideo(file);
      setEpHls(relativePath || "");
    } catch (e: unknown) {
      fail(e, "upload failed");
      setUploadedName(null);
    } finally {
      setUploadBusy(false);
    }
  }

  function handleDrop(e: DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    setDragOver(false);
    if (uploadBusy) return;
    const file = e.dataTransfer.files?.[0] || null;
    if (file) void onUploadFile(file);
  }

  const selectedDrama = dramas.find((d) => String(d.id) === epDramaId) || null;
  const freeCount = Number(selectedDrama?.freeEpisodeCount ?? 3);
  const episodeNumber = Math.max(1, Number(epNo) || 1);
  const isFreeEpisode = episodeNumber <= freeCount;

  async function addEpisode() {
    if (!epDramaId) return;
    const sourceIsHls = /\.m3u8(?:\?|$)/i.test(epHls.trim());
    setBusy(true);
    try {
      const ep = await creatorApi<any>(`/dramas/${epDramaId}/episodes`, {
        method: "POST",
        body: JSON.stringify({
          episodeNumber,
          title: `Episode ${episodeNumber}`,
          isFree: isFreeEpisode,
          priceCredits: isFreeEpisode ? 0 : Number(epPrice),
          hlsUrl: sourceIsHls ? epHls.trim() : undefined,
          originalUrl: epHls.trim() || undefined,
        }),
      });
      if (epHls && !sourceIsHls && ep?.id) {
        try {
          await creatorApi("/transcode", {
            method: "POST",
            body: JSON.stringify({ relativePath: epHls, episodeId: String(ep.id) }),
          });
        } catch {
          /* optional */
        }
      }
      toast.success(c.uploadSuccess);
      await reload();
      setEpHls("");
      setUploadedName(null);
      setEpNo(String(episodeNumber + 1));
    } catch (e: unknown) {
      fail(e, "episode failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-h3 font-semibold text-ink">{t("creator.uploadTitle")}</h2>
        <p className="mt-1 text-body-sm text-ink-muted">{c.uploadSubtitle}</p>
      </div>

      {err && (
        <p
          role="alert"
          className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-body-sm text-danger"
        >
          {err}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.75fr)]">
        {/* Main Upload Panel */}
        <section className="rounded-2xl border border-line bg-surface p-6">
          {loaded && dramas.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-surface-2 text-ink-subtle">
                <Film className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-4 text-body font-semibold text-ink">{c.uploadNoDraftTitle}</h3>
              <p className="mt-1.5 max-w-sm text-body-sm text-ink-muted">{c.uploadNoDraftDesc}</p>
              <Link
                href="/creator/works?new=1"
                className={cn(buttonVariants({ variant: "primary", size: "sm" }), "mt-5")}
              >
                <Plus className="h-4 w-4" aria-hidden />
                <span>{c.uploadGoCreate}</span>
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="upload-drama"
                  className="mb-1.5 block text-caption font-medium text-ink-muted"
                >
                  {c.uploadStep1Label}
                </label>
                <select
                  id="upload-drama"
                  className="w-full rounded-xl border border-line bg-base px-3.5 py-2.5 text-body-sm text-ink focus:border-brand focus:outline-none"
                  value={epDramaId}
                  onChange={(e) => {
                    const dramaId = e.target.value;
                    setEpDramaId(dramaId);
                    const drama = dramas.find((d) => String(d.id) === dramaId);
                    const maxEpisode = Math.max(
                      0,
                      ...((drama?.episodes || []).map((ep: any) => Number(ep.episodeNumber) || 0)),
                    );
                    setEpNo(String(maxEpisode + 1));
                  }}
                >
                  <option value="">{t("creator.selectDrama")}</option>
                  {dramas.map((d) => (
                    <option key={String(d.id)} value={String(d.id)}>
                      {d.titleEn}
                      {d.titleZh && d.titleZh !== d.titleEn ? ` (${d.titleZh})` : ""}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="upload-ep-no"
                    className="mb-1.5 block text-caption font-medium text-ink-muted"
                  >
                    {c.uploadEpisodeNoLabel}
                  </label>
                  <input
                    id="upload-ep-no"
                    type="number"
                    min={1}
                    className="w-full rounded-xl border border-line bg-base px-3.5 py-2.5 text-body-sm text-ink focus:border-brand focus:outline-none"
                    value={epNo}
                    onChange={(e) => setEpNo(e.target.value)}
                  />
                </div>
                <div>
                  <label
                    htmlFor="upload-ep-price"
                    className="mb-1.5 block text-caption font-medium text-ink-muted"
                  >
                    {c.uploadPriceLabel}
                  </label>
                  <input
                    id="upload-ep-price"
                    type="number"
                    min={0}
                    disabled={isFreeEpisode}
                    className="w-full rounded-xl border border-line bg-base px-3.5 py-2.5 text-body-sm text-ink disabled:opacity-50 focus:border-brand focus:outline-none"
                    value={isFreeEpisode ? "0" : epPrice}
                    onChange={(e) => setEpPrice(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-xl border border-line bg-surface-2/60 px-3.5 py-2.5 text-caption text-ink-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-info" aria-hidden />
                <span>
                  {(isFreeEpisode ? c.uploadPricingFreeHint : c.uploadPricingPaidHint).replace(
                    "{free}",
                    String(freeCount),
                  )}
                </span>
              </div>

              {/* Drag & Drop Video Dropzone */}
              <div>
                <label
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(true);
                  }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  className={cn(
                    "flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors",
                    dragOver
                      ? "border-brand bg-brand-soft"
                      : epHls
                        ? "border-success/40 bg-success/5"
                        : "border-line bg-base/60 hover:border-line-strong hover:bg-surface-2/40",
                  )}
                >
                  <input
                    type="file"
                    accept="video/mp4,video/*,.mp4,.mov,.mkv,.webm"
                    className="hidden"
                    disabled={uploadBusy}
                    onChange={(e) => void onUploadFile(e.target.files?.[0] || null)}
                  />
                  {uploadBusy ? (
                    <>
                      <Loader2 className="h-8 w-8 animate-spin text-brand" aria-hidden />
                      <p className="mt-3 text-body-sm font-medium text-ink">
                        {t("creator.uploading")}
                      </p>
                      {uploadedName ? (
                        <p className="mt-1 text-caption text-ink-subtle">{uploadedName}</p>
                      ) : null}
                    </>
                  ) : epHls ? (
                    <>
                      <CheckCircle2 className="h-8 w-8 text-success" aria-hidden />
                      <p className="mt-3 text-body-sm font-medium text-ink">
                        {c.uploadUploadedReady}
                      </p>
                      <p className="mt-1 max-w-full truncate text-caption text-ink-subtle">
                        {uploadedName || epHls}
                      </p>
                    </>
                  ) : (
                    <>
                      <CloudUpload className="h-8 w-8 text-brand" aria-hidden />
                      <p className="mt-3 text-body-sm font-medium text-ink">{c.uploadDropTitle}</p>
                      <p className="mt-1 text-caption text-ink-subtle">{c.uploadDropHint}</p>
                    </>
                  )}
                </label>
              </div>

              {/* Collapsible Advanced Source URL */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowAdvanced((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-caption font-medium text-ink-subtle hover:text-ink"
                >
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
                      showAdvanced && "rotate-180",
                    )}
                    aria-hidden
                  />
                  <span>{c.uploadAdvancedToggle}</span>
                </button>
                {showAdvanced && (
                  <div className="mt-2.5">
                    <label
                      htmlFor="upload-source-url"
                      className="mb-1.5 block text-caption font-medium text-ink-muted"
                    >
                      {c.uploadSourceLabel}
                    </label>
                    <input
                      id="upload-source-url"
                      className="w-full rounded-xl border border-line bg-base px-3.5 py-2.5 text-body-sm text-ink placeholder:text-ink-subtle focus:border-brand focus:outline-none"
                      placeholder={t("creator.sourcePath")}
                      value={epHls}
                      onChange={(e) => setEpHls(e.target.value)}
                    />
                  </div>
                )}
              </div>

              <button
                type="button"
                disabled={busy || uploadBusy || !epDramaId || !epHls.trim()}
                className={cn(buttonVariants({ variant: "primary", size: "md" }), "w-full")}
                onClick={() => void addEpisode()}
              >
                {busy ? c.uploadSubmitting : t("creator.addEpisode")}
              </button>
            </div>
          )}
        </section>

        {/* Right Rail: Tips + ZaiDrama Sidebar Promo */}
        <div className="space-y-5">
          <aside className="rounded-2xl border border-line bg-surface p-5">
            <h3 className="text-body font-semibold text-ink">{c.uploadSpecTitle}</h3>
            <ul className="mt-3 space-y-2.5 text-body-sm text-ink-muted">
              {c.uploadSpecs.map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </aside>

          <ZaiDramaPromoCard channel="velvet_creator_upload" variant="sidebar" />
        </div>
      </div>
    </div>
  );
}

export default function CreatorUploadPage() {
  return (
    <Suspense fallback={null}>
      <CreatorUploadInner />
    </Suspense>
  );
}
