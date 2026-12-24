"use client";

import { ArrowRight, CalendarCheck } from "lucide-react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { locales, type Locale } from "@/i18n.config";

/**
 * Sticky bottom call-to-action bar shown only on small viewports.
 *
 * Sends visitors to the in-app `/bookings` page so they land on the
 * embedded Cliniko scheduler experience rather than bouncing to the
 * raw Cliniko URL in a new tab.
 *
 * Hidden on admin routes (anything under `/{locale}/admin`) so the
 * public-only booking link doesn't follow staff around the back office.
 */
export function MobileBookingCta() {
  const t = useTranslations("mobileBookingCta");
  const pathname = usePathname() ?? "";

  const locale = locales.find(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (locale && isAdminPath(pathname, locale)) return null;

  const onBookingsPage =
    pathname === "/bookings" ||
    (locale ? pathname === `/${locale}/bookings` : false);
  if (onBookingsPage) return null;

  const href = locale
    ? `/${locale}/bookings#booking-scheduler`
    : "/bookings#booking-scheduler";

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border/70 bg-background/90 px-4 pt-3 shadow-[0_-8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl motion-safe:animate-in motion-safe:slide-in-from-bottom-4 motion-safe:fade-in motion-safe:duration-500 md:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <a
        href={href}
        data-testid="mobile-booking-cta"
        className="group flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <CalendarCheck aria-hidden className="mr-2 h-4 w-4" />
        {t("label")}
        <ArrowRight
          aria-hidden
          className="ml-2 h-4 w-4 transition-transform duration-200 ease-luxury motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
        />
      </a>
    </div>
  );
}

function isAdminPath(pathname: string, locale: Locale): boolean {
  return pathname === `/${locale}/admin` || pathname.startsWith(`/${locale}/admin/`);
}
