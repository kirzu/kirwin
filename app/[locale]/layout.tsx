import type { Metadata } from "next";
import Link from "next/link";
import { Manrope, Newsreader } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales, isLocale, type Locale } from "@/i18n.config";
import { SITE_URL } from "@/lib/seo";
import { getMessages as loadLocaleMessages } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/language-switcher";
import { MainNav } from "@/components/main-nav";
import { MobileMenu } from "@/components/mobile-menu";
import { CookieBanner } from "@/components/cookie-banner";
import { MobileBookingCta } from "@/components/mobile-booking-cta";
import { FloatingBookNow } from "@/components/floating-book-now";
import { ScrollProgress } from "@/components/scroll-progress";
import { PageTransition } from "@/components/page-transition";
import { Instagram } from "lucide-react";
import "../globals.css";

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

/** Editorial serif headings balance the clean, highly legible body face. */
const display = Newsreader({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/**
 * Per-locale metadata. The site name/description live in the message
 * catalogue so editors can update them without touching this file.
 *
 * Open Graph / Twitter defaults are also resolved here so social share
 * cards pick up the site name, description, and portrait without each
 * page having to redefine them.
 */
export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  if (!isLocale(params.locale)) return {};
  const t = await getTranslations({ locale: params.locale, namespace: "site" });
  const name = t("name");
  const description = t("description");
  return {
    metadataBase: new URL(SITE_URL),
    title: name,
    description,
    openGraph: {
      title: name,
      description,
      url: `/${params.locale}`,
      siteName: name,
      locale: params.locale.replace("-", "_"),
      type: "website",
      images: [
        {
          url: "/assets/stephen-portrait.jpg",
          width: 1200,
          height: 630,
          alt: name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: name,
      description,
      images: ["/assets/stephen-portrait.jpg"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) {
    notFound();
  }
  const locale = params.locale as Locale;

  // Enable static rendering for this locale.
  setRequestLocale(locale);

  const messages = await loadLocaleMessages(locale);
  const t = await getTranslations({ locale, namespace: "nav" });
  const tSite = await getTranslations({ locale, namespace: "site" });
  const tSwitcher = await getTranslations({
    locale,
    namespace: "languageSwitcher",
  });
  const tFooter = await getTranslations({ locale, namespace: "footer" });

  return (
    <html lang={locale} className={`${sans.variable} ${display.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <NextIntlClientProvider locale={locale} messages={messages as never}>
          <ScrollProgress />
          <header className="site-header sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
            <nav className="mx-auto flex min-h-[4.75rem] max-w-7xl items-center justify-between gap-4 px-5 text-sm sm:px-8">
              <div className="flex min-w-0 items-center">
                <a
                  href={`/${locale}`}
                  className="truncate font-sans text-sm font-semibold tracking-tight text-foreground transition-colors duration-200 hover:text-primary sm:text-base"
                >
                  {tSite("name")}
                </a>
              </div>
              <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end lg:gap-8">
                <MainNav
                  locale={locale}
                  labels={{
                    home: t("home"),
                    about: t("about"),
                    courses: t("courses"),
                    bookings: t("bookings"),
                    testimonials: t("testimonials"),
                    contact: t("contact"),
                  }}
                />
                <LanguageSwitcher
                  ariaLabel={tSwitcher("label")}
                  switchToTemplate={tSwitcher("switchTo")}
                  showLabel={false}
                />
              </div>
              <MobileMenu
                locale={locale}
                navLabels={{
                  home: t("home"),
                  about: t("about"),
                  courses: t("courses"),
                  bookings: t("bookings"),
                  testimonials: t("testimonials"),
                  contact: t("contact"),
                }}
                switcherLabel={tSwitcher("label")}
                switchToTemplate={tSwitcher("switchTo")}
              />
            </nav>
          </header>
          <main className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <footer className="border-t border-border/80">
            <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 pb-28 pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8 md:pb-8">
              <span>
                {tFooter("copyright", { year: new Date().getFullYear() })}
              </span>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <a
                  href="https://www.instagram.com/stephenkirwinbodyworks/"
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={tFooter("social.instagramLabel")}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-zinc-500 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:text-zinc-400"
                  data-testid="footer-instagram"
                >
                  <Instagram aria-hidden="true" className="h-5 w-5" />
                </a>
                {/* TODO: add Facebook and LinkedIn icon links here once their
                 * URLs are provided. Keep the same lucide icon + target/rel
                 * pattern as the Instagram link above.
                 */}
                <Link
                  href={`/${locale}/privacy`}
                  className="link-underline transition-colors hover:text-primary"
                >
                  {tFooter("links.privacy")}
                </Link>
                <Link
                  href={`/${locale}/terms`}
                  className="link-underline transition-colors hover:text-primary"
                >
                  {tFooter("links.terms")}
                </Link>
              </div>
            </div>
          </footer>
          <MobileBookingCta />
          <FloatingBookNow />
          <CookieBanner />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
