"use client";

import { useState } from "react";
import Link from "next/link";
import { Clapperboard, Coins, Sparkles, Upload, Wallet } from "lucide-react";
import { useAuth } from "@/components/auth-context";
import { useLocale } from "@/lib/i18n";
import { CREATOR_STUDIO_COPY } from "@/lib/creator-studio-copy";
import { ZaiDramaPromoCard } from "@/components/creator/zaidrama-promo-card";
import { buttonVariants } from "@/components/ui/button";
import { creatorActivate, getSession } from "@/lib/api";
import { formatApiError, useToast } from "@/components/toast";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";

export function CreatorGate({ onActivated }: { onActivated?: () => void }) {
  const { user, openLogin, applySession } = useAuth();
  const { t, locale } = useLocale();
  const c = CREATOR_STUDIO_COPY[locale];
  const toast = useToast();
  const [activating, setActivating] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const stepIcons = [Sparkles, Upload, Coins] as const;

  async function handleActivate() {
    if (!user) {
      openLogin();
      return;
    }
    setActivating(true);
    setErr(null);
    try {
      await creatorActivate();
      track("creator_activate");
      const session = await getSession();
      await applySession({ ...(session || {}), isCreator: true });
      onActivated?.();
    } catch (e: unknown) {
      const msg = formatApiError(e, t("creator.openTitle"));
      setErr(msg);
      toast.error(msg);
    } finally {
      setActivating(false);
    }
  }

  return (
    <main className="mx-auto max-w-[1040px] px-4 pb-20 pt-10 md:px-6 md:pt-14">
      <section className="relative overflow-hidden rounded-3xl border border-line bg-surface p-7 text-center shadow-2 md:p-12">
        <div className="mx-auto flex max-w-2xl flex-col items-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand-soft px-3.5 py-1 text-caption font-semibold text-brand">
            <Clapperboard className="h-3.5 w-3.5" aria-hidden />
            <span>{c.gateEyebrow}</span>
            <span className="text-ink-subtle">·</span>
            <span className="text-gold">{c.gateSharePill}</span>
          </div>

          <h1 className="mt-5 text-h2 font-bold tracking-tight text-ink md:text-h1">
            {c.gateHeadline}
          </h1>
          <p className="mt-4 max-w-xl text-body text-ink-muted">{c.gateLead}</p>

          {err && (
            <p
              role="alert"
              className="mt-4 rounded-lg border border-danger/40 bg-danger/10 px-4 py-2 text-body-sm text-danger"
            >
              {err}
            </p>
          )}

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center">
            <button
              type="button"
              className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full sm:w-auto")}
              disabled={activating}
              onClick={() => void handleActivate()}
            >
              <Wallet className="h-4 w-4" aria-hidden />
              <span>
                {activating
                  ? t("creator.activating")
                  : user
                    ? t("creator.confirm")
                    : t("creator.loginToOpen")}
              </span>
            </button>
            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
                "w-full sm:w-auto",
              )}
            >
              {c.backHome}
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-h4 font-semibold text-ink">{c.gateStepsTitle}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {c.gateSteps.map((step, idx) => {
            const Icon = stepIcons[idx] || Sparkles;
            return (
              <div
                key={step.num}
                className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-soft text-brand">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="text-caption font-bold tracking-widest text-ink-subtle">
                    STEP {step.num}
                  </span>
                </div>
                <h3 className="mt-4 text-body font-semibold text-ink">{step.title}</h3>
                <p className="mt-1.5 text-body-sm leading-relaxed text-ink-muted">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <ZaiDramaPromoCard channel="velvet_creator_gate" variant="hero" className="mt-8" />
    </main>
  );
}
