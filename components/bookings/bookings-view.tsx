"use client";

import { ArrowRight, ExternalLink, Mail, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import type { Locale } from "@/i18n.config";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/animations/animated-section";
import { FadeIn } from "@/components/animations/fade-in";
import { LineReveal, SectionEyebrow } from "@/components/animations";
import { MassageOptionsSection } from "@/components/massage-options-section";
import { PricingSection } from "@/components/pricing-section";
import { SessionPriceList } from "@/components/session-price-list";
import { CLINIKO_BOOKING_URL } from "@/lib/cliniko";

export interface BookingsViewProps {
  locale: Locale;
}

/**
 * Client-side view for the public Bookings page.
 *
 * The `/bookings` route now embeds the Cliniko scheduler directly so
 * visitors can pick a time without leaving the site. A fallback link
 * sits below the iframe for clients whose browser cannot render the
 * embed (very rare, but worth handling gracefully).
 */
export function BookingsView({ locale }: BookingsViewProps) {
  const t = useTranslations("bookings");
  const tFunnel = useTranslations("bookingFunnel");
  const tPricing = useTranslations("pricing");

  return (
    <div className="flex flex-col text-foreground">
      {/* Concise hero with prices and a direct route to the scheduler. */}
      <section
        aria-labelledby="bookings-hero-title"
        className="border-b border-border"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-10 sm:py-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
          <div className="flex flex-col items-start gap-5">
            <FadeIn direction="up" delay={0.05}>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                <Sparkles aria-hidden className="h-3.5 w-3.5" />
                {tFunnel("onlineScheduler")}
              </span>
            </FadeIn>

            <FadeIn direction="up" delay={0.1}>
              <div className="flex flex-col gap-4">
                <h1
                  id="bookings-hero-title"
                  className="font-display text-3xl font-medium leading-tight tracking-tight sm:text-5xl"
                >
                  {t("title")}
                </h1>
                <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                  {t("intro")}
                </p>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.15} className="w-full sm:w-auto">
              <Button
                asChild
                size="lg"
                shimmer
                className="group min-h-12 w-full rounded-full px-7 text-base sm:w-auto"
              >
                <a href="#booking-scheduler" data-testid="bookings-hero-cta">
                  {tFunnel("chooseTime")}
                  <ArrowRight
                    aria-hidden
                    className="ml-2 h-4 w-4 transition-transform duration-200 ease-luxury motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
                  />
                </a>
              </Button>
            </FadeIn>
          </div>

          <FadeIn direction="left" delay={0.1}>
            <div className="grid gap-4 xl:grid-cols-2">
              <article className="luxe-card h-full rounded-2xl border border-border/80 bg-background p-5 sm:p-6">
                <SectionEyebrow className="mb-3">
                  {tFunnel("priceEyebrow")}
                </SectionEyebrow>
                <h2 className="mb-5 font-display text-xl font-medium leading-tight sm:text-2xl">
                  {tFunnel("priceTitle")}
                </h2>
                <SessionPriceList
                  href="#booking-scheduler"
                  testId="bookings-quick-prices"
                />
                <p className="mt-4 text-xs leading-5 text-muted-foreground sm:text-sm">
                  {tFunnel("priceHint")}
                </p>
              </article>

              <article
                id="package-prices"
                data-testid="bookings-quick-packages"
                className="luxe-card h-full scroll-mt-24 rounded-2xl border border-border/80 bg-background p-5 sm:p-6"
              >
                <SectionEyebrow className="mb-3">
                  {tFunnel("packageEyebrow")}
                </SectionEyebrow>
                <h2 className="mb-5 font-display text-xl font-medium leading-tight sm:text-2xl">
                  {tFunnel("packageTitle")}
                </h2>
                <dl className="flex flex-col">
                  <div
                    data-testid="bookings-quick-packages-60"
                    className="border-b border-border py-4 first:pt-0"
                  >
                    <dt className="text-sm font-medium leading-5 text-muted-foreground">
                      {tPricing("package60")}
                    </dt>
                    <dd className="mt-2 font-display text-xl font-semibold tracking-tight text-foreground">
                      {tPricing("pricePackage60")}
                    </dd>
                  </div>
                  <div
                    data-testid="bookings-quick-packages-90"
                    className="pt-4"
                  >
                    <dt className="text-sm font-medium leading-5 text-muted-foreground">
                      {tPricing("package90")}
                    </dt>
                    <dd className="mt-2 font-display text-xl font-semibold tracking-tight text-foreground">
                      {tPricing("pricePackage90")}
                    </dd>
                  </div>
                </dl>
                <p className="mt-4 text-xs leading-5 text-muted-foreground sm:text-sm">
                  {tPricing("footnote")}
                </p>
              </article>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* The scheduler follows the concise hero on every screen size. */}
      <section
        id="booking-scheduler"
        aria-labelledby="bookings-scheduler-title"
        className="scroll-mt-24 bg-muted/30"
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6 sm:py-12">
          <FadeIn direction="up" duration={0.65}>
            <div className="px-2 sm:px-0">
              <SectionEyebrow className="mb-3">
                {tFunnel("onlineScheduler")}
              </SectionEyebrow>
              <h2
                id="bookings-scheduler-title"
                className="font-display text-2xl font-medium leading-tight sm:text-3xl"
              >
                {tFunnel("schedulerTitle")}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
                {tFunnel("schedulerIntro")}
              </p>
            </div>
          </FadeIn>

          <FadeIn direction="up" duration={0.8}>
            <div className="luxe-card overflow-hidden rounded-2xl border border-border bg-background shadow-[0_18px_60px_-30px_rgba(0,72,173,0.3)]">
              <iframe
                title={t("iframeTitle")}
                src={CLINIKO_BOOKING_URL}
                loading="eager"
                className="block h-[70vh] min-h-[28rem] w-full rounded-2xl border-0 bg-background"
                data-testid="bookings-cliniko-iframe"
                allow="payment"
              />
            </div>
          </FadeIn>

          <AnimatedSection
            direction="up"
            distance={20}
            duration={0.7}
            delay={0.1}
          >
            <div className="flex flex-col items-center gap-3 text-center">
              <SectionEyebrow>{t("fallbackTitle")}</SectionEyebrow>
              <p className="max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                {t("fallbackBody")}
              </p>
              <Button asChild variant="outline" className="min-h-11 rounded-full">
                <a
                  href={CLINIKO_BOOKING_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-testid="bookings-cliniko-fallback"
                >
                  <ExternalLink aria-hidden className="mr-2 h-4 w-4" />
                  {t("fallbackCta")}
                  <ArrowRight aria-hidden className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Treatment details and package pricing remain available below booking. */}
      <MassageOptionsSection
        locale={locale}
        namespace="bookings"
        ariaLabelledById="bookings-massage-options-title"
        showCta={false}
      />

      {/* Session fees — single sessions and ten-session packages */}
      <PricingSection
        locale={locale}
        ariaLabelledById="bookings-pricing-title"
        testId="bookings-pricing"
      />

      {/* Cancellation policy */}
      <section aria-labelledby="bookings-policy-title">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 px-6 py-10 text-center sm:py-12">
          <FadeIn direction="up">
            <SectionEyebrow>{t("policyTitle")}</SectionEyebrow>
          </FadeIn>
          <FadeIn direction="up" delay={0.05}>
            <p className="max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              {t("policyBody")}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* After you book — a small sign-off */}
      <section aria-labelledby="bookings-after-title">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-6 py-14 text-center sm:py-20">
          <LineReveal className="-mb-4" />
          <FadeIn direction="up">
            <SectionEyebrow>{t("afterTitle")}</SectionEyebrow>
          </FadeIn>
          <FadeIn direction="up" delay={0.05}>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              {t("afterBody")}
            </p>
          </FadeIn>
          <FadeIn direction="up" delay={0.1}>
            <Button asChild variant="outline" className="min-h-11 rounded-sm">
              <a href={`/${locale}/contact`}>
                <Mail aria-hidden className="mr-2 h-4 w-4" />
                {t("afterCta")}
                <ArrowRight aria-hidden className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
