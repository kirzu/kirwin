"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { locales, localeLabels, isLocale, type Locale } from "@/i18n.config";
import { cn } from "@/lib/utils";

/**
 * Minimal locale-aware navigation control.
 *
 * Renders one link per supported locale. The link target swaps the leading
 * locale segment in the current pathname so users stay on the same page
 * after switching languages. Paths that don't already carry a locale
 * segment fall back to the locale root.
 *
 * `variant` controls visual density:
 *   - `"header"` (default): compact pills for the desktop header.
 *   - `"drawer"`: larger pills (≥44px tall/wide) for the mobile menu.
 *
 * `showLabel` toggles the full language name vs the short locale code so
 * the mobile drawer can save space by showing only "EN" / "繁中" when
 * needed.
 */
export function LanguageSwitcher({
  ariaLabel,
  switchToTemplate,
  variant = "header",
  showLabel = true,
  onNavigate,
}: {
  ariaLabel: string;
  switchToTemplate: string;
  variant?: "header" | "drawer";
  showLabel?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname() ?? "/";

  const targets = useMemo(() => {
    return locales.map((locale) => ({
      locale,
      label: localeLabels[locale],
      short: shortLocaleCode(locale),
      href: swapLocale(pathname, locale),
    }));
  }, [pathname]);

  const isDrawer = variant === "drawer";
  const currentLocale = locales.find(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  return (
    <div
      className={cn(
        "flex items-center rounded-full border border-border/80 bg-muted/50 p-0.5 text-sm",
        isDrawer && "w-full"
      )}
      aria-label={ariaLabel}
    >
      {targets.map(({ locale, label, short, href }) => {
        return (
          <Link
            key={locale}
            href={href}
            onClick={onNavigate}
            aria-label={switchToTemplate.replace("{label}", label)}
            aria-current={currentLocale === locale ? "true" : undefined}
            className={cn(
              "inline-flex min-h-11 flex-1 items-center justify-center rounded-full px-3 text-center font-medium text-muted-foreground transition-[color,background-color,box-shadow] duration-200 ease-luxury hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              currentLocale === locale &&
                "bg-background text-foreground shadow-sm",
              isDrawer && "px-4 py-3"
            )}
          >
            {showLabel ? label : short}
          </Link>
        );
      })}
    </div>
  );
}

/**
 * Short, locale-only code shown when the full language name would
 * overflow the mobile header. Matches the locale segments used in URLs.
 */
function shortLocaleCode(locale: Locale): string {
  if (locale === "zh-Hant") return "繁中";
  return locale.toUpperCase();
}

function swapLocale(pathname: string, target: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0 && isLocale(segments[0])) {
    segments[0] = target;
    return `/${segments.join("/")}`;
  }
  return `/${target}`;
}
