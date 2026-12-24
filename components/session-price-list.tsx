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
      className="flex flex-col"
    >
      {SESSION_PRICES.map((item) => (
        <li key={item.suffix} className="border-b border-border last:border-b-0">
          <a
            href={href}
            data-testid={`${testId}-${item.suffix}`}
            className="group flex min-h-20 items-center justify-between gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
          >
            <span className="text-sm font-medium leading-5 text-muted-foreground transition-colors duration-200 group-hover:text-foreground">
              {t(item.labelKey)}
            </span>
            <span className="flex items-center gap-3 text-right">
              <span className="whitespace-nowrap font-display text-2xl font-medium tracking-tight text-foreground">
                {t(item.priceKey)}
              </span>
              <ArrowRight
                aria-hidden
                className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 ease-luxury motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
              />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
