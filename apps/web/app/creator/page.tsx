"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Coins,
  Film,
  Plus,
  Sparkles,
  Upload,
  Wallet,
} from "lucide-react";
import { useLocale } from "@/lib/i18n";
import { buildZaiDramaUrl, CREATOR_STUDIO_COPY } from "@/lib/creator-studio-copy";
import { buttonVariants } from "@/components/ui/button";
import { creatorApi } from "@/lib/creator-api";
import { formatApiError, useToast } from "@/components/toast";
import { EarningsChart } from "@/components/creator/earnings-chart";
import { DramaStatusBadge } from "@/components/creator/creator-status-badge";
import { ZaiDramaPromoCard } from "@/components/creator/zaidrama-promo-card";
import { cn, mediaUrl } from "@/lib/utils";
import { formatCreatorUsd } from "@/lib/creator-money";

export default function CreatorOverviewPage() {
  const { t, locale } = useLocale();
  const c = CREATOR_STUDIO_COPY[locale];
  const toast = useToast();
  const [dash, setDash] = useState<any>(null);
  const [dramas, setDramas] = useState<any[]>([]);
  const [daily, setDaily] = useState<{ day: string; totalVnd: string; orders: number }[]>([]);
  const [earnDays, setEarnDays] = useState<7 | 30>(7);
  const [err, setErr] = useState<string | null>(null);

  const load = useCallback(async () => {
    setErr(null);
    try {
      const [d, earn, list] = await Promise.all([
        creatorApi<any>("/dashboard"),
        creatorApi<{ rows: { day: string; totalVnd: string; orders: number }[] }>(
          `/earnings/daily?days=${earnDays}`,
        ),
        creatorApi<any[]>("/dramas").catch(() => []),
      ]);
      setDash(d);
      setDaily(earn?.rows || []);
      setDramas(Array.isArray(list) ? list : []);
    } catch (e: unknown) {
      const msg = formatApiError(e, "error");
      setErr(msg);
      toast.error(msg);
    }
  }, [earnDays, toast]);

  useEffect(() => {
    void load();
  }, [load]);

  const publishedCount = dramas.filter((d) => d.status === "PUBLISHED").length;
  const showChecklist = publishedCount === 0;
  const zaiChecklistHref = buildZaiDramaUrl("velvet_creator_checklist", locale);

  return (
    <div className="space-y-7">
      {err && (
        <p
          role="alert"
          className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-body-sm text-danger"
        >
          {err}
        </p>
      )}

      {/* 4-Card KPI Grid */}
      {dash && (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-brand/30 bg-gradient-to-br from-brand/12 via-surface to-surface p-5">
            <div className="flex items-center justify-between">
              <span className="text-caption font-medium text-ink-muted">
                {t("creator.available")}
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-soft text-brand">
                <Wallet className="h-4 w-4" aria-hidden />
              </span>
            </div>
            <div className="mt-3 text-h3 font-bold tabular-nums text-ink">
              {formatCreatorUsd(dash.availableVnd)}
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="text-[11px] text-ink-subtle">{c.kpiAvailableHint}</span>
              <Link
                href="/creator/wallet"
                className="inline-flex shrink-0 items-center gap-1 text-caption font-semibold text-brand hover:underline"
              >
                {c.kpiGoWithdraw}
                <ArrowRight className="h-3 w-3" aria-hidden />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5">
            <div className="flex items-center justify-between">
              <span className="text-caption font-medium text-ink-muted">
                {t("creator.pending")}
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-surface-2 text-gold">
                <Clock className="h-4 w-4" aria-hidden />
              </span>
            </div>
            <div className="mt-3 text-h3 font-bold tabular-nums text-ink">
              {formatCreatorUsd(dash.pendingVnd)}
            </div>
            <p className="mt-3 text-[11px] text-ink-subtle">{c.kpiPendingHint}</p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5">
            <div className="flex items-center justify-between">
              <span className="text-caption font-medium text-ink-muted">
                {t("creator.totalEarned")}
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-surface-2 text-success">
                <Coins className="h-4 w-4" aria-hidden />
              </span>
            </div>
            <div className="mt-3 text-h3 font-bold tabular-nums text-ink">
              {formatCreatorUsd(dash.totalEarnedVnd)}
            </div>
            <p className="mt-3 text-[11px] text-ink-subtle">{c.kpiTotalHint}</p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5">
            <div className="flex items-center justify-between">
              <span className="text-caption font-medium text-ink-muted">
                {t("creator.dramaCount")}
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-surface-2 text-info">
                <Film className="h-4 w-4" aria-hidden />
              </span>
            </div>
            <div className="mt-3 text-h3 font-bold tabular-nums text-ink">
              {Number(dash.dramas ?? dramas.length ?? 0)}
            </div>
            <p className="mt-3 text-[11px] text-ink-subtle">{c.kpiDramasHint}</p>
          </div>
        </section>
      )}

      {/* Launch Checklist for new / pre-publish creators */}
      {showChecklist && (
        <section className="rounded-2xl border border-line bg-surface p-6">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-h4 font-semibold text-ink">{c.checklistTitle}</h2>
              <p className="mt-1 text-body-sm text-ink-muted">{c.checklistSub}</p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {/* Step 1: ZaiDrama */}
            <div className="flex flex-col justify-between rounded-xl border border-brand/25 bg-brand-soft/40 p-4">
              <div>
                <span className="text-[11px] font-bold tracking-widest text-brand">STEP 01</span>
                <h3 className="mt-1.5 text-body font-semibold text-ink">
                  {c.checklistSteps[0].title}
                </h3>
                <p className="mt-1 text-body-sm text-ink-muted">{c.checklistSteps[0].desc}</p>
              </div>
              <a
                href={zaiChecklistHref}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "primary", size: "sm" }),
                  "mt-4 w-full justify-center",
                )}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                <span>{c.checklistSteps[0].cta}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
            </div>

            {/* Step 2: Create Drama */}
            <div className="flex flex-col justify-between rounded-xl border border-line bg-surface-2/60 p-4">
              <div>
                <span className="text-[11px] font-bold tracking-widest text-ink-subtle">
                  STEP 02
                </span>
                <h3 className="mt-1.5 text-body font-semibold text-ink">
                  {c.checklistSteps[1].title}
                </h3>
                <p className="mt-1 text-body-sm text-ink-muted">{c.checklistSteps[1].desc}</p>
              </div>
              <Link
                href="/creator/works?new=1"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "sm" }),
                  "mt-4 w-full justify-center",
                )}
              >
                <Plus className="h-3.5 w-3.5" aria-hidden />
                <span>{c.checklistSteps[1].cta}</span>
              </Link>
            </div>

            {/* Step 3: Upload */}
            <div className="flex flex-col justify-between rounded-xl border border-line bg-surface-2/60 p-4">
              <div>
                <span className="text-[11px] font-bold tracking-widest text-ink-subtle">
                  STEP 03
                </span>
                <h3 className="mt-1.5 text-body font-semibold text-ink">
                  {c.checklistSteps[2].title}
                </h3>
                <p className="mt-1 text-body-sm text-ink-muted">{c.checklistSteps[2].desc}</p>
              </div>
              <Link
                href="/creator/upload"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "sm" }),
                  "mt-4 w-full justify-center",
                )}
              >
                <Upload className="h-3.5 w-3.5" aria-hidden />
                <span>{c.checklistSteps[2].cta}</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Main Split: Earnings Trend + Recent Dramas */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)]">
        <section>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-h4 font-semibold text-ink">{t("creator.earnTrend")}</h2>
            <div className="inline-flex rounded-lg border border-line bg-surface p-0.5">
              {([7, 30] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setEarnDays(d)}
                  className={cn(
                    "rounded-md px-3 py-1 text-caption font-medium transition-colors",
                    earnDays === d
                      ? "bg-brand text-white"
                      : "text-ink-muted hover:text-ink",
                  )}
                >
                  {d}d
                </button>
              ))}
            </div>
          </div>
          <EarningsChart rows={daily} />
        </section>

        <section>
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-h4 font-semibold text-ink">{c.recentWorksTitle}</h2>
            <Link
              href="/creator/works"
              className="inline-flex items-center gap-1 text-caption font-medium text-brand hover:underline"
            >
              {c.viewAllWorks}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>

          <div className="mt-4 rounded-2xl border border-line bg-surface p-4">
            {dramas.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-surface-2 text-ink-subtle">
                  <Film className="h-5 w-5" aria-hidden />
                </span>
                <p className="mt-3 text-body-sm font-medium text-ink">{c.noWorksYet}</p>
                <p className="mt-1 max-w-xs text-caption text-ink-subtle">{c.noWorksDesc}</p>
                <Link
                  href="/creator/works?new=1"
                  className={cn(buttonVariants({ variant: "primary", size: "sm" }), "mt-4")}
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden />
                  <span>{c.newDramaBtn}</span>
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-line">
                {dramas.slice(0, 4).map((d) => {
                  const cover = d.coverUrl ? mediaUrl(d.coverUrl) : "";
                  return (
                    <li key={String(d.id)} className="flex items-center gap-3 py-3 first:pt-1 last:pb-1">
                      <div className="h-14 w-10 shrink-0 overflow-hidden rounded-lg border border-line bg-surface-2">
                        {cover ? (
                          <img
                            src={cover}
                            alt={d.titleEn || ""}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="grid h-full w-full place-items-center text-ink-subtle">
                            <Film className="h-4 w-4" aria-hidden />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-body-sm font-medium text-ink">
                          {d.titleZh && locale === "zh" ? d.titleZh : d.titleEn}
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-2">
                          <DramaStatusBadge status={d.status} />
                          <span className="text-caption text-ink-subtle">
                            {d._count?.episodes ?? 0} {c.episodesUnit}
                          </span>
                        </div>
                      </div>
                      <Link
                        href={`/creator/works/${d.id}`}
                        className={buttonVariants({ variant: "ghost", size: "sm" })}
                      >
                        {t("creator.manage")}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>
      </div>

      {/* ZaiDrama AI Studio Promo Banner */}
      <ZaiDramaPromoCard channel="velvet_creator_overview" variant="hero" />
    </div>
  );
}
