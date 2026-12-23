"use client";

import { useEffect } from "react";

export function PortfolioMotion() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
    let dispose: (() => void) | undefined;
    let generation = 0;

    async function start(intro: boolean) {
      const current = ++generation;
      dispose?.();
      dispose = undefined;
      if (reduced.matches) return;

      const [{ gsap }, { ScrollTrigger }, smooth] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        finePointer.matches ? import("lenis") : null,
      ]);
      if (current !== generation) return;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = smooth ? new smooth.default({ smoothWheel: true, syncTouch: false }) : null;
      const tick = (seconds: number) => lenis?.raf(seconds * 1000);
      if (lenis) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
      }

      const context = gsap.context(() => {
        if (intro && window.scrollY < 50 && !document.hidden) {
          gsap.timeline({ defaults: { ease: "expo.out" } })
            .from("[data-hero-line]", { y: 22, duration: 0.9, stagger: 0.08 })
            .from(".computer img", { y: -14, scale: 0.95, rotate: 3, duration: 1.15 }, 0)
            .from(".hero-summary, .hero-actions", { y: 14, duration: 0.7, stagger: 0.07 }, 0.1)
            .from(".spark", { scale: 0, stagger: 0.12, duration: 0.48 }, 0.28)
            .from(".annotation", { clipPath: "inset(0 0 100% 0)", duration: 0.55 }, 0.45);
        }

        document.querySelectorAll("[data-motion-heading], [data-reveal]").forEach((target) => {
          if (target.getBoundingClientRect().top < window.innerHeight) return;
          const heading = target.hasAttribute("data-motion-heading");
          gsap.from(heading ? target.querySelectorAll(".heading-word") : target, {
            ...(heading ? { yPercent: 100, stagger: 0.07 } : { y: 28, opacity: 0.65 }),
            ease: "power3.out",
            duration: 0.72,
            scrollTrigger: { trigger: target, start: "top 96%", once: true },
          });
        });

        const desk = document.querySelector<HTMLElement>(".desk");
        if (!desk || !finePointer.matches) return;
        const x = gsap.quickTo(".computer", "x", { duration: 0.7, ease: "power3.out" });
        const y = gsap.quickTo(".computer", "y", { duration: 0.7, ease: "power3.out" });
        const move = (event: PointerEvent) => {
          const bounds = desk.getBoundingClientRect();
          x(((event.clientX - bounds.left) / bounds.width - 0.5) * 18);
          y(((event.clientY - bounds.top) / bounds.height - 0.5) * 14);
        };
        const reset = () => { x(0); y(0); };
        desk.addEventListener("pointermove", move);
        desk.addEventListener("pointerleave", reset);
        window.addEventListener("blur", reset);
        document.addEventListener("visibilitychange", reset);
        return () => {
          desk.removeEventListener("pointermove", move);
          desk.removeEventListener("pointerleave", reset);
          window.removeEventListener("blur", reset);
          document.removeEventListener("visibilitychange", reset);
        };
      });

      const refresh = () => ScrollTrigger.refresh();
      const observer = new ResizeObserver(refresh);
      observer.observe(document.body);
      document.fonts.ready.then(() => {
        if (current === generation) refresh();
      });
      window.addEventListener("load", refresh);
      dispose = () => {
        observer.disconnect();
        window.removeEventListener("load", refresh);
        context.revert();
        if (lenis) {
          gsap.ticker.remove(tick);
          lenis.destroy();
        }
      };
    }

    const restart = () => void start(false).catch(() => undefined);
    void start(true).catch(() => undefined);
    reduced.addEventListener("change", restart);
    finePointer.addEventListener("change", restart);
    return () => {
      ++generation;
      reduced.removeEventListener("change", restart);
      finePointer.removeEventListener("change", restart);
      dispose?.();
    };
  }, []);

  return null;
}
