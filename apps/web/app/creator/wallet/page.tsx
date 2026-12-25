"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  CloudUpload,
  ShieldCheck,
  ShieldAlert,
  Wallet,
} from "lucide-react";
import { useLocale } from "@/lib/i18n";
import { CREATOR_STUDIO_COPY } from "@/lib/creator-studio-copy";
import { buttonVariants } from "@/components/ui/button";
import { creatorApi, creatorUploadKycDoc } from "@/lib/creator-api";
import { formatApiError, useToast } from "@/components/toast";
import { EarningsChart } from "@/components/creator/earnings-chart";
import { CreatorWithdrawModal } from "@/components/creator/creator-withdraw-modal";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";
import { formatCreatorUsd } from "@/lib/creator-money";

export default function CreatorWalletPage() {
  const { t, locale } = useLocale();
  const c = CREATOR_STUDIO_COPY[locale];
  const toast = useToast();

  const [dash, setDash] = useState<any>(null);
  const [kyc, setKyc] = useState<any>(null);
  const [daily, setDaily] = useState<{ day: string; totalVnd: string; orders: number }[]>([]);
  const [earnDays, setEarnDays] = useState<7 | 30>(7);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [kycFormOpen, setKycFormOpen] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const [cccdNumber, setCccdNumber] = useState("");
  const [taxCode, setTaxCode] = useState("");
  const [bankName, setBankName] = useState("");
  const [bankAccountNo, setBankAccountNo] = useState("");
  const [bankHolder, setBankHolder] = useState("");
  const [cccdFrontUrl, setCccdFrontUrl] = useState("");
  const [cccdBackUrl, setCccdBackUrl] = useState("");
  const [kycDocBusy, setKycDocBusy] = useState(false);
  const [kycDocMsg, setKycDocMsg] = useState<string | null>(null);
  const [kycBusy, setKycBusy] = useState(false);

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
      const [d, k, earn] = await Promise.all([
        creatorApi<any>("/dashboard"),
        creatorApi<any>("/kyc/status"),
        creatorApi<{ rows: { day: string; totalVnd: string; orders: number }[] }>(
          `/earnings/daily?days=${earnDays}`,
        ),
      ]);
      setDash(d);
      setKyc(k);
      setDaily(earn?.rows || []);
    } catch (e: unknown) {
      fail(e, "error");
    }
  }, [earnDays, fail]);

  useEffect(() => {
    void reload();
  }, [reload]);

  const available = Number(dash?.availableVnd || 0);
  const kycApproved = kyc?.kycStatus === "APPROVED";
  const kycPendingReview = kyc?.kycStatus === "PENDING" && !!kyc?.taxCode;
  const needKyc = !kycApproved;

  async function submitKyc() {
    if (
      !cccdNumber.trim() ||
      !taxCode.trim() ||
      !bankName.trim() ||
      !bankAccountNo.trim() ||
      !bankHolder.trim()
    ) {
      fail(t("creator.kycIncomplete"), "kyc incomplete");
      return;
    }
    setKycBusy(true);
    try {
      await creatorApi("/kyc/submit", {
        method: "POST",
        body: JSON.stringify({
          cccdNumber,
          cccdFrontUrl: cccdFrontUrl || undefined,
          cccdBackUrl: cccdBackUrl || undefined,
          faceVerified: true,
          taxCode,
          bankAccount: {
            bank: bankName,
            account: bankAccountNo,
            name: bankHolder,
          },
        }),
      });
      track("kyc_submit");
      setKycFormOpen(false);
      await reload();
      toast.success(t("creator.kycOk"));
    } catch (e: unknown) {
      fail(e, "kyc failed");
    } finally {
      setKycBusy(false);
    }
  }

  async function uploadKycDoc(file: File, kind: "cccd-front" | "cccd-back") {
    setKycDocBusy(true);
    setKycDocMsg(t("creator.uploading"));
    try {
      const { originalUrl } = await creatorUploadKycDoc(file, kind);
      if (kind === "cccd-front") setCccdFrontUrl(originalUrl);
      else setCccdBackUrl(originalUrl);
      setKycDocMsg(null);
    } catch (e: unknown) {
      setKycDocMsg(formatApiError(e, "upload fail"));
    } finally {
      setKycDocBusy(false);
    }
  }

  function openWithdraw() {
    if (!kycApproved) {
      toast.error(t("creator.withdrawNeedKyc"));
      setKycFormOpen(true);
      return;
    }
    setWithdrawOpen(true);
  }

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

      {/* Hero Balance Card */}
      {dash && (
        <section className="rounded-2xl border border-brand/25 bg-gradient-to-br from-brand/12 via-surface to-surface p-6 md:p-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-caption font-semibold text-brand">
                <Wallet className="h-3.5 w-3.5" aria-hidden />
                <span>{c.walletHeroEyebrow}</span>
              </div>
              <p className="mt-3 text-caption text-ink-muted">{c.walletHeroAvailable}</p>
              <div className="mt-1 text-h1 font-bold tabular-nums text-ink">
                {formatCreatorUsd(available)}
              </div>
              <p className="mt-2 text-caption text-ink-subtle">{c.walletWithdrawHint}</p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-line bg-base/60 px-4 py-3">
                  <div className="text-[11px] text-ink-subtle">{c.walletHeroPending}</div>
                  <div className="mt-1 text-body font-bold tabular-nums text-ink">
                    {formatCreatorUsd(dash.pendingVnd)}
                  </div>
                </div>
                <div className="rounded-xl border border-line bg-base/60 px-4 py-3">
                  <div className="text-[11px] text-ink-subtle">{c.walletHeroTotal}</div>
                  <div className="mt-1 text-body font-bold tabular-nums text-ink">
                    {formatCreatorUsd(dash.totalEarnedVnd)}
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-stretch gap-1.5 sm:items-end">
                <button
                  type="button"
                  disabled={!kycApproved}
                  title={!kycApproved ? t("creator.withdrawNeedKyc") : undefined}
                  className={buttonVariants({ variant: "primary", size: "md" })}
                  onClick={openWithdraw}
                >
                  {t("creator.withdrawAction")}
                </button>
                {!kycApproved && (
                  <span className="text-[11px] text-ink-subtle">
                    {t("creator.withdrawNeedKyc")}
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* KYC Verification Card */}
      {needKyc ? (
        <section className="rounded-2xl border border-line bg-surface p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <span
                className={cn(
                  "grid h-10 w-10 shrink-0 place-items-center rounded-xl",
                  kycPendingReview ? "bg-gold-soft text-gold" : "bg-surface-2 text-ink-muted",
                )}
              >
                {kycPendingReview ? (
                  <Clock className="h-5 w-5" aria-hidden />
                ) : (
                  <ShieldAlert className="h-5 w-5" aria-hidden />
                )}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-body font-semibold text-ink">
                    {kycPendingReview ? t("creator.kycPendingTitle") : t("creator.kycNoneTitle")}
                  </h3>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                      kycPendingReview
                        ? "bg-gold-soft text-gold"
                        : "bg-surface-2 text-ink-muted",
                    )}
                  >
                    {kycPendingReview ? t("creator.kycStatusPending") : t("creator.kycStatusNone")}
                  </span>
                </div>
                <p className="mt-1.5 text-body-sm text-ink-muted">
                  {kycPendingReview ? t("creator.kycPendingBody") : t("creator.kycNoneBody")}
                </p>
                <p className="mt-1 text-caption text-ink-subtle">
                  {kycPendingReview ? t("creator.kycPendingHint") : t("creator.kycNoneHint")}
                </p>
              </div>
            </div>

            {!kycPendingReview && (
              <button
                type="button"
                className={cn(buttonVariants({ variant: "secondary", size: "sm" }), "shrink-0")}
                onClick={() => setKycFormOpen((v) => !v)}
              >
                {kycFormOpen ? t("common.close") : t("creator.kycNoneCta")}
              </button>
            )}
          </div>

          {kycFormOpen && !kycPendingReview && (
            <div className="mt-6 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
              <div>
                <label htmlFor="kyc-cccd" className="mb-1.5 block text-caption font-medium text-ink-muted">
                  {c.kycIdLabel}
                </label>
                <input
                  id="kyc-cccd"
                  className="w-full rounded-xl border border-line bg-base px-3.5 py-2.5 text-body-sm text-ink focus:border-brand focus:outline-none"
                  placeholder="9 / 12 digits"
                  value={cccdNumber}
                  onChange={(e) => setCccdNumber(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="kyc-tax" className="mb-1.5 block text-caption font-medium text-ink-muted">
                  {c.kycTaxLabel}
                </label>
                <input
                  id="kyc-tax"
                  className="w-full rounded-xl border border-line bg-base px-3.5 py-2.5 text-body-sm text-ink focus:border-brand focus:outline-none"
                  placeholder="Tax code"
                  value={taxCode}
                  onChange={(e) => setTaxCode(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="kyc-bank" className="mb-1.5 block text-caption font-medium text-ink-muted">
                  {c.kycBankLabel}
                </label>
                <input
                  id="kyc-bank"
                  className="w-full rounded-xl border border-line bg-base px-3.5 py-2.5 text-body-sm text-ink focus:border-brand focus:outline-none"
                  placeholder={t("creator.bankName")}
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="kyc-acc" className="mb-1.5 block text-caption font-medium text-ink-muted">
                  {c.kycAccountLabel}
                </label>
                <input
                  id="kyc-acc"
                  className="w-full rounded-xl border border-line bg-base px-3.5 py-2.5 text-body-sm text-ink focus:border-brand focus:outline-none"
                  placeholder={t("creator.bankAccount")}
                  value={bankAccountNo}
                  onChange={(e) => setBankAccountNo(e.target.value)}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="kyc-holder" className="mb-1.5 block text-caption font-medium text-ink-muted">
                  {c.kycHolderLabel}
                </label>
                <input
                  id="kyc-holder"
                  className="w-full rounded-xl border border-line bg-base px-3.5 py-2.5 text-body-sm text-ink focus:border-brand focus:outline-none"
                  placeholder={t("creator.bankHolder")}
                  value={bankHolder}
                  onChange={(e) => setBankHolder(e.target.value)}
                />
              </div>

              <div className="sm:col-span-2">
                <span className="mb-2 block text-caption font-medium text-ink-muted">
                  {c.kycDocsLabel}
                </span>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label
                    className={cn(
                      "flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-4 text-body-sm transition-colors",
                      cccdFrontUrl
                        ? "border-success/40 bg-success/5 text-success"
                        : "border-line bg-base/60 text-ink-muted hover:text-ink",
                    )}
                  >
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      disabled={kycDocBusy}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) void uploadKycDoc(f, "cccd-front");
                      }}
                    />
                    {cccdFrontUrl ? (
                      <CheckCircle2 className="h-4 w-4" aria-hidden />
                    ) : (
                      <CloudUpload className="h-4 w-4" aria-hidden />
                    )}
                    <span>{cccdFrontUrl ? c.kycFrontDone : t("creator.uploadCccdFront")}</span>
                  </label>

                  <label
                    className={cn(
                      "flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-4 text-body-sm transition-colors",
                      cccdBackUrl
                        ? "border-success/40 bg-success/5 text-success"
                        : "border-line bg-base/60 text-ink-muted hover:text-ink",
                    )}
                  >
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      disabled={kycDocBusy}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) void uploadKycDoc(f, "cccd-back");
                      }}
                    />
                    {cccdBackUrl ? (
                      <CheckCircle2 className="h-4 w-4" aria-hidden />
                    ) : (
                      <CloudUpload className="h-4 w-4" aria-hidden />
                    )}
                    <span>{cccdBackUrl ? c.kycBackDone : t("creator.uploadCccdBack")}</span>
                  </label>
                </div>
              </div>

              {kycDocMsg && (
                <p className="sm:col-span-2 text-caption text-ink-subtle">{kycDocMsg}</p>
              )}

              <button
                type="button"
                disabled={kycBusy}
                className={cn(buttonVariants({ variant: "primary" }), "sm:col-span-2")}
                onClick={() => void submitKyc()}
              >
                {t("creator.submitKyc")}
              </button>
            </div>
          )}
        </section>
      ) : (
        <section className="flex items-center gap-3 rounded-2xl border border-success/25 bg-success/5 px-5 py-4">
          <ShieldCheck className="h-5 w-5 shrink-0 text-success" aria-hidden />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-body-sm font-semibold text-ink">
                {t("creator.kycApprovedTitle")}
              </span>
              <span className="rounded-full bg-success/15 px-2 py-0.5 text-[11px] font-semibold text-success">
                {t("creator.kycStatusApproved")}
              </span>
            </div>
            <p className="mt-0.5 text-caption text-ink-muted">{t("creator.kycApprovedBody")}</p>
          </div>
        </section>
      )}

      {/* Earnings Trend */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-h4 font-semibold text-ink">{t("creator.earnTrend")}</h3>
          <div className="inline-flex rounded-lg border border-line bg-surface p-0.5">
            {([7, 30] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setEarnDays(d)}
                className={cn(
                  "rounded-md px-3 py-1 text-caption font-medium transition-colors",
                  earnDays === d ? "bg-brand text-white" : "text-ink-muted hover:text-ink",
                )}
              >
                {d}d
              </button>
            ))}
          </div>
        </div>
        <EarningsChart rows={daily} />
      </section>

      <CreatorWithdrawModal
        open={withdrawOpen}
        onClose={() => setWithdrawOpen(false)}
        availableVnd={available}
        kycApproved={kycApproved}
        onGoKyc={() => {
          setWithdrawOpen(false);
          setKycFormOpen(true);
        }}
        onSuccess={() => {
          toast.success(t("creator.withdrawOk"));
          void reload();
        }}
      />
    </div>
  );
}
