"use client";

import { useId } from "react";
import { TrendingUp } from "lucide-react";
import { useLocale } from "@/lib/i18n";
import { CREATOR_STUDIO_COPY } from "@/lib/creator-studio-copy";
import { formatCreatorUsd } from "@/lib/creator-money";

export function EarningsChart({
  rows,
}: {
  rows: { day: string; totalVnd: string; orders: number }[];
}) {
  const { t, locale } = useLocale();
  const c = CREATOR_STUDIO_COPY[locale];
  const gradId = useId();

  if (!rows.length) {
    return (
      <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-surface-2/40 px-6 py-10 text-center">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-surface-2 text-ink-subtle">
          <TrendingUp className="h-5 w-5" aria-hidden />
        </span>
        <p className="mt-3 text-body-sm font-medium text-ink">{t("creator.emptyData")}</p>
        <p className="mt-1 max-w-md text-caption text-ink-subtle">{c.chartEmptyDesc}</p>
      </div>
    );
  }

  const vals = rows.map((r) => Number(r.totalVnd || 0));
  const total = vals.reduce((a, b) => a + b, 0);
  const totalOrders = rows.reduce((a, r) => a + (Number(r.orders) || 0), 0);
  const max = Math.max(...vals, 1);

  const w = Math.max(480, rows.length * 26);
  const h = 156;
  const padX = 12;
  const padY = 14;
  const usableW = w - padX * 2;
  const usableH = h - padY * 2;

  const coords = vals.map((v, i) => {
    const x = padX + (i * usableW) / Math.max(rows.length - 1, 1);
    const y = h - padY - (v / max) * usableH;
    return { x, y, v, row: rows[i] };
  });

  const linePoints = coords.map((pt) => `${pt.x},${pt.y}`).join(" ");
  const areaPath = [
    `M ${coords[0].x},${h - padY}`,
    ...coords.map((pt) => `L ${pt.x},${pt.y}`),
    `L ${coords[coords.length - 1].x},${h - padY}`,
    "Z",
  ].join(" ");

  const midIdx = Math.floor(rows.length / 2);

  return (
    <div className="mt-4 rounded-2xl border border-line bg-surface p-5">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-baseline gap-2.5">
          <span className="text-caption text-ink-subtle">{t("creator.chartTotal")}</span>
          <span className="text-h4 font-bold tabular-nums text-ink">{formatCreatorUsd(total)}</span>
        </div>
        <span className="rounded-full bg-surface-2 px-2.5 py-0.5 text-caption tabular-nums text-ink-muted">
          {totalOrders} {c.ordersLabel}
        </span>
      </div>

      <svg viewBox={`0 0 ${w} ${h}`} className="h-40 w-full" role="img" aria-label="earnings">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-brand)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--color-brand)" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {[0, 0.5, 1].map((ratio) => {
          const y = padY + ratio * usableH;
          return (
            <line
              key={ratio}
              x1={padX}
              x2={w - padX}
              y1={y}
              y2={y}
              stroke="var(--color-line)"
              strokeDasharray="3 4"
            />
          );
        })}

        <path d={areaPath} fill={`url(#${gradId})`} />
        <polyline
          fill="none"
          stroke="var(--color-brand)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={linePoints}
        />

        {coords.map((pt) => (
          <g key={pt.row.day}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r="3.2"
              fill="var(--color-surface)"
              stroke="var(--color-brand)"
              strokeWidth="2"
            >
              <title>
                {pt.row.day}: {formatCreatorUsd(pt.v)} ({pt.row.orders} {c.ordersLabel})
              </title>
            </circle>
          </g>
        ))}
      </svg>

      <div className="mt-2 flex items-center justify-between text-[11px] tabular-nums text-ink-subtle">
        <span>{rows[0]?.day?.slice(5)}</span>
        {rows.length > 4 ? <span>{rows[midIdx]?.day?.slice(5)}</span> : null}
        <span>{rows[rows.length - 1]?.day?.slice(5)}</span>
      </div>
    </div>
  );
}
