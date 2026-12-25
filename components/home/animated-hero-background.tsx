"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/animations/use-reduced-motion";

/**
 * Slow CSS drift plus a restrained pointer-responsive pool of light.
 * Only fine pointers get the interactive layer; touch devices and
 * reduced-motion visitors keep the same ambient colour without movement.
 */
export function AnimatedHeroBackground() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    const light = lightRef.current;
    const hero = root?.parentElement;
    if (!root || !light || !hero) return;

    const finePointer = window.matchMedia("(pointer: fine)");
    if (reducedMotion || !finePointer.matches) {
      root.dataset.pointerMotion = "static";
      light.style.transform = "";
      return;
    }

    root.dataset.pointerMotion = "enhanced";
    let frame: number | null = null;
    const current = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    const render = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      light.style.transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0)`;

      if (
        Math.abs(target.x - current.x) > 0.02 ||
        Math.abs(target.y - current.y) > 0.02
      ) {
        frame = requestAnimationFrame(render);
      } else {
        frame = null;
      }
    };

    const schedule = () => {
      if (frame === null) frame = requestAnimationFrame(render);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = hero.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      target.x = Math.max(-1, Math.min(1, x)) * 64;
      target.y = Math.max(-1, Math.min(1, y)) * 48;
      schedule();
    };

    const handlePointerLeave = () => {
      target.x = 0;
      target.y = 0;
      schedule();
    };

    hero.addEventListener("pointermove", handlePointerMove, { passive: true });
    hero.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      hero.removeEventListener("pointermove", handlePointerMove);
      hero.removeEventListener("pointerleave", handlePointerLeave);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      style={{ transform: "translateZ(0)" }}
      data-testid="hero-ambient"
      data-pointer-motion="static"
    >
      <div className="hero-gradient__mesh" />
      <div
        ref={lightRef}
        className="hero-pointer-light"
        data-testid="hero-pointer-light"
      />
      <span
        className="hero-blob hero-blob--primary"
        style={{
          top: "-12%",
          left: "-8%",
          width: "55vw",
          height: "55vw",
          maxWidth: "720px",
          maxHeight: "720px",
          animationDuration: "22s",
        }}
      />
      <span
        className="hero-blob hero-blob--secondary"
        style={{
          top: "20%",
          right: "-10%",
          width: "50vw",
          height: "50vw",
          maxWidth: "640px",
          maxHeight: "640px",
          animationDuration: "18s",
          animationDelay: "-4s",
        }}
      />
      <span
        className="hero-blob hero-blob--primary"
        style={{
          bottom: "-18%",
          left: "30%",
          width: "60vw",
          height: "60vw",
          maxWidth: "760px",
          maxHeight: "760px",
          opacity: 0.4,
          animationDuration: "25s",
          animationDelay: "-9s",
        }}
      />
    </div>
  );
}
