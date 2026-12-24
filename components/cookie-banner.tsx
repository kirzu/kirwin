"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

const STORAGE_KEY = "kirwin-cookie-consent";

/**
 * Bottom-of-screen cookie consent banner.
 *
 * Reads its consent flag from `localStorage` on mount and hides itself
 * once the visitor has accepted. The banner is suppressed during
 * server rendering so the markup matches the client on first paint
 * (and so the hydration tree is clean).
 */
export function CookieBanner() {
  const t = useTranslations("cookieBanner");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) !== "accepted") {
        setVisible(true);
      }
    } catch {
      // Ignore storage errors (private mode, disabled cookies, etc.) —
      // we simply fall through and don't show the banner.
    }
  }, []);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={t("accept")}
      className="fixed inset-x-0 bottom-[4.5rem] z-50 px-4 pb-4 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-300 sm:px-6 sm:pb-6 md:bottom-0"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-start gap-3 rounded-2xl border border-border/80 bg-background/95 px-5 py-4 text-xs text-muted-foreground shadow-[0_16px_50px_-24px_rgba(15,23,42,0.3)] backdrop-blur-xl sm:flex-row sm:items-center sm:gap-4 sm:text-sm">
        <p className="flex-1 leading-relaxed">{t("message")}</p>
        <button
          type="button"
          onClick={() => {
            try {
              window.localStorage.setItem(STORAGE_KEY, "accepted");
            } catch {
              // Ignore storage failures — the user still sees the UI
              // dismiss even if persistence failed.
            }
            setVisible(false);
          }}
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-primary px-5 text-xs font-medium text-primary-foreground transition-[background-color,transform] duration-200 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-safe:active:scale-[0.98]"
        >
          {t("accept")}
        </button>
      </div>
    </div>
  );
}
