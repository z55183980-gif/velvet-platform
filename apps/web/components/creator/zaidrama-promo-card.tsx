"use client";

import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { useLocale } from "@/lib/i18n";
import { buildZaiDramaUrl, CREATOR_STUDIO_COPY } from "@/lib/creator-studio-copy";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ZaiDramaPromoCard({
  channel = "velvet_creator",
  variant = "hero",
  className,
}: {
  channel?: string;
  variant?: "hero" | "sidebar";
  className?: string;
}) {
  const { locale } = useLocale();
  const c = CREATOR_STUDIO_COPY[locale];
  const href = buildZaiDramaUrl(channel, locale);

  if (variant === "sidebar") {
    return (
      <aside
        className={cn(
          "rounded-2xl border border-brand/25 bg-gradient-to-br from-brand/12 via-surface to-surface p-5",
          className,
        )}
      >
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-1 text-[11px] font-semibold text-brand">
          <Sparkles className="h-3 w-3" aria-hidden />
          <span>ZaiDrama</span>
        </div>
        <h3 className="mt-3 text-body font-semibold text-ink">{c.promoSideTitle}</h3>
        <p className="mt-1.5 text-body-sm leading-relaxed text-ink-muted">{c.promoSideDesc}</p>
        <a
          href={href}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className={cn(buttonVariants({ variant: "primary", size: "sm" }), "mt-4 w-full")}
        >
          <span>{c.promoSideCta}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
        <p className="mt-2.5 text-center text-[11px] text-ink-subtle">{c.promoSubNote}</p>
      </aside>
    );
  }

  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-2xl border border-brand/25 bg-gradient-to-br from-brand/14 via-surface to-surface-2 p-6 md:p-7",
        className,
      )}
    >
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand-soft px-3 py-1 text-caption font-semibold text-brand">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            <span>{c.promoEyebrow}</span>
          </div>
          <h3 className="mt-3 text-h4 font-bold text-ink md:text-[1.35rem]">{c.promoTitle}</h3>
          <p className="mt-2 text-body-sm leading-relaxed text-ink-muted">{c.promoDesc}</p>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
            {c.promoHighlights.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 text-caption text-ink-muted"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-success" aria-hidden />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-stretch gap-2 sm:items-start lg:items-end">
          <a
            href={href}
            target="_blank"
            rel="nofollow noopener noreferrer"
            className={cn(buttonVariants({ variant: "primary", size: "md" }), "whitespace-nowrap")}
          >
            <Sparkles className="h-4 w-4" aria-hidden />
            <span>{c.promoCta}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
          <span className="text-[11px] text-ink-subtle">{c.promoSubNote}</span>
        </div>
      </div>
    </section>
  );
}
