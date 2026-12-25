"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "@/components/animations/use-reduced-motion";
import { Button } from "@/components/ui/button";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface ImmersiveStudioSceneProps {
  bookingHref: string;
}

/**
 * A cinematic pause between the service menu and Stephen's approach.
 * Desktop motion is scrubbed by scroll; mobile gets one light entrance.
 * The content remains readable without JavaScript and reduced-motion
 * visitors always receive the fully visible, static composition.
 */
export function ImmersiveStudioScene({
  bookingHref,
}: ImmersiveStudioSceneProps) {
  const t = useTranslations("home.studioScene");
  const rootRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const frame = frameRef.current;
      const media = mediaRef.current;
      const copy = copyRef.current;
      const progress = progressRef.current;
      if (!frame || !media || !copy || !progress) return;

      if (reducedMotion) {
        gsap.set([frame, media, copy, progress], {
          clearProps: "transform,opacity",
        });
        return;
      }

      const mediaQueries = gsap.matchMedia();

      mediaQueries.add("(min-width: 768px)", () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: frame,
            start: "top 88%",
            end: "center 42%",
            scrub: 0.8,
          },
        });

        timeline
          .fromTo(
            frame,
            { scale: 0.94, opacity: 0.72 },
            { scale: 1, opacity: 1, ease: "none" },
            0,
          )
          .fromTo(
            media,
            { scale: 1.14, yPercent: -4 },
            { scale: 1.03, yPercent: 3, ease: "none" },
            0,
          )
          .fromTo(
            copy,
            { y: 48, opacity: 0 },
            { y: 0, opacity: 1, ease: "none" },
            0.12,
          )
          .fromTo(
            progress,
            { scaleX: 0 },
            { scaleX: 1, ease: "none" },
            0,
          );
      });

      mediaQueries.add("(max-width: 767px)", () => {
        gsap.fromTo(
          frame,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: frame,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          },
        );
        gsap.fromTo(
          media,
          { scale: 1.08 },
          {
            scale: 1,
            duration: 1.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: frame,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          },
        );
        gsap.set(progress, { scaleX: 1 });
      });

      return () => mediaQueries.revert();
    },
    { scope: rootRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      ref={rootRef}
      aria-labelledby="home-studio-scene-title"
      className="relative overflow-hidden py-14 sm:py-20 lg:py-28"
      data-testid="immersive-studio-scene"
      data-motion={reducedMotion ? "reduced" : "enabled"}
    >
      <div className="mx-auto max-w-[90rem] px-4 sm:px-8">
        <div
          ref={frameRef}
          className="relative isolate h-[38rem] overflow-hidden rounded-[1.75rem] bg-[#07111f] shadow-2xl sm:h-[42rem] sm:rounded-[2.5rem] lg:h-[min(48rem,82svh)] lg:min-h-[40rem]"
          data-testid="studio-scene-frame"
        >
          <div
            ref={mediaRef}
            className="absolute -inset-[8%] will-change-transform"
            data-testid="studio-scene-media"
          >
            <Image
              src="/assets/stephen-working.jpg"
              alt={t("imageAlt")}
              fill
              sizes="(max-width: 768px) 100vw, 1440px"
              className="object-cover object-[52%_42%] saturate-[0.72]"
            />
          </div>

          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-[#07111f] via-[#07111f]/55 to-[#07111f]/10 sm:bg-gradient-to-r sm:from-[#07111f]/95 sm:via-[#07111f]/58 sm:to-[#07111f]/10"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[url('/assets/page-background.jpg')] opacity-[0.07] mix-blend-soft-light"
          />

          <div className="relative z-10 flex h-full flex-col justify-between p-6 text-white sm:p-10 lg:p-16">
            <div className="flex items-start justify-between gap-4 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-white/70 sm:text-xs">
              <span>{t("eyebrow")}</span>
              <span className="text-right">{t("location")}</span>
            </div>

            <div
              ref={copyRef}
              className="max-w-2xl"
              data-testid="studio-scene-copy"
            >
              <h2
                id="home-studio-scene-title"
                className="font-display text-3xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
              >
                {t("title")}
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-lg sm:leading-8">
                {t("body")}
              </p>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="group mt-7 min-h-12 rounded-full border-white/35 bg-white/10 px-6 text-white backdrop-blur-sm hover:bg-white hover:text-slate-950"
              >
                <a href={bookingHref} data-testid="studio-scene-booking-cta">
                  {t("cta")}
                  <ArrowRight
                    aria-hidden
                    className="ml-2 h-4 w-4 transition-transform duration-300 ease-luxury motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1"
                  />
                </a>
              </Button>
            </div>
          </div>

          <span
            ref={progressRef}
            aria-hidden
            className="absolute inset-x-0 bottom-0 z-20 h-0.5 origin-left bg-white/75"
            data-testid="studio-scene-progress"
          />
        </div>
      </div>
    </section>
  );
}
