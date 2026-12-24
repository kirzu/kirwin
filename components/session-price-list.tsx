"use client";

import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

const SESSION_PRICES = [
  { labelKey: "single60", priceKey: "priceSingle60", suffix: "60" },
  { labelKey: "single90", priceKey: "priceSingle90", suffix: "90" },
] as const;

export interface SessionPriceListProps {
  href: string;
  testId: string;
}

/**
 * Compact, actionable single-session pricing for the first screen.
 * Both options lead to the general Cliniko scheduler; treatment-specific
 * links are intentionally not fabricated.
 */
export function SessionPriceList({ href, testId }: SessionPriceListProps) {
  const t = useTranslations("pricing");

  return (
    <ul
      aria-label={t("singleHeading")}
      data-testid={testId}
      className="grid grid-cols-2 gap-3"
    >
      {SESSION_PRICES.map((item) => (
        <li key={item.suffix}>
          <a
            href={href}
            data-testid={`${testId}-${item.suffix}`}
            className="group flex min-h-24 h-full flex-col justify-between gap-3 rounded-xl border border-border/80 bg-background/75 p-4 transition-[transform,border-color,box-shadow,background-color] duration-300 ease-luxury hover:border-primary/35 hover:bg-background hover:shadow-[0_14px_34px_-22px_rgba(0,72,173,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-safe:hover:-translate-y-1"
          >
            <span className="text-sm font-medium leading-5 text-muted-foreground">
              {t(item.labelKey)}
            </span>
            <span className="flex items-end justify-between gap-2">
              <span className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {t(item.priceKey)}
              </span>
              <ArrowRight
                aria-hidden
                className="mb-1 h-4 w-4 shrink-0 text-primary transition-transform duration-200 ease-luxury motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
              />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
