"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Clapperboard,
  Film,
  LayoutDashboard,
  Plus,
  Sparkles,
  Upload,
  Wallet,
} from "lucide-react";
import { useLocale } from "@/lib/i18n";
import { buildZaiDramaUrl, CREATOR_STUDIO_COPY } from "@/lib/creator-studio-copy";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
  {
    href: "/creator",
    labelKey: "creator.navOverview",
    icon: LayoutDashboard,
    match: (p: string) => p === "/creator" || p === "/creator/",
  },
  {
    href: "/creator/works",
    labelKey: "creator.navWorks",
    icon: Film,
    match: (p: string) => p.startsWith("/creator/works"),
  },
  {
    href: "/creator/upload",
    labelKey: "creator.navUpload",
    icon: Upload,
    match: (p: string) => p.startsWith("/creator/upload"),
  },
  {
    href: "/creator/wallet",
    labelKey: "creator.navWallet",
    icon: Wallet,
    match: (p: string) =>
      p.startsWith("/creator/wallet") ||
      p.startsWith("/creator/earnings") ||
      p.startsWith("/creator/withdraw") ||
      p.startsWith("/creator/kyc"),
  },
] as const;

export function CreatorShell({ children }: { children: ReactNode }) {
  const { t, locale } = useLocale();
  const c = CREATOR_STUDIO_COPY[locale];
  const pathname = usePathname() || "/creator";
  const zaiHref = buildZaiDramaUrl("velvet_creator_nav", locale);

  return (
    <div className="mx-auto max-w-[1120px] px-4 pb-20 pt-8 md:px-6 md:pt-10">
      <div className="rounded-2xl border border-line bg-surface p-5 shadow-1 md:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3.5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
              <Clapperboard className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-h3 font-bold text-ink md:text-h2">{c.studioTitle}</h1>
                <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-[11px] font-semibold text-gold">
                  {c.gateSharePill}
                </span>
              </div>
              <p className="mt-1 text-body-sm text-ink-muted">{c.studioSubtitle}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={zaiHref}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "secondary", size: "sm" }),
                "border-brand/30 text-ink hover:border-brand/50",
              )}
            >
              <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden />
              <span>{c.aiToolBtn}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-ink-subtle" aria-hidden />
            </a>
            <Link
              href="/creator/works?new=1"
              className={buttonVariants({ variant: "primary", size: "sm" })}
            >
              <Plus className="h-4 w-4" aria-hidden />
              <span>{c.newDramaBtn}</span>
            </Link>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <nav
            className="-mx-1 flex items-center gap-1.5 overflow-x-auto px-1"
            aria-label={c.studioTitle}
          >
            {NAV.map((item) => {
              const Icon = item.icon;
              const active = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-body-sm font-medium transition-colors",
                    active
                      ? "bg-brand text-white shadow-1"
                      : "text-ink-muted hover:bg-surface-2 hover:text-ink",
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                  <span>{t(item.labelKey)}</span>
                </Link>
              );
            })}
          </nav>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-caption font-medium text-ink-subtle transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
            <span>{c.backHome}</span>
          </Link>
        </div>
      </div>

      <div className="mt-7">{children}</div>
    </div>
  );
}
