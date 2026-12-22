"use client";

import { useEffect } from "react";

export function PortfolioMotion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined;
    let generation = 0;
    let introFrame = 0;

    async function start(allowIntro: boolean) {
      const current = ++generation;
      dispose?.();
      dispose = undefined;
      if (preference.matches) return;

      const desktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      const [animation, scroll, smooth] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        desktop ? import("lenis") : null,
      ]);
      if (current !== generation) return;

      const { gsap } = animation;
      const { ScrollTrigger } = scroll;
      gsap.registerPlugin(ScrollTrigger);

      // Native scrolling on touch devices keeps gestures and browser snapping intact.
      const lenis = smooth ? new smooth.default({ smoothWheel: true, syncTouch: false }) : null;
      const tick = (seconds: number) => lenis?.raf(seconds * 1000);
      const refresh = () => ScrollTrigger.refresh();
      if (lenis) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
      }

      const context = gsap.context(() => {
        if (allowIntro && window.scrollY < 50 && !document.hidden) {
          const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
          intro
            .from("[data-hero-art] img", { scale: 1.035, duration: 1.4 })
            .from("[data-hero-line]", { y: 22, duration: 0.9, stagger: 0.1 }, 0.05);
        }

        document.querySelectorAll("[data-motion-heading]").forEach((heading) => {
          if (heading.getBoundingClientRect().top < window.innerHeight) return;
          gsap.from(heading.querySelectorAll(".heading-word"), {
            yPercent: 105,
            stagger: 0.07,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: { trigger: heading, start: "top 94%", once: true },
          });
        });
      });

      document.fonts.ready.then(() => {
        if (current === generation) refresh();
      });
      window.addEventListener("load", refresh);
      dispose = () => {
        window.removeEventListener("load", refresh);
        context.revert();
        if (lenis) {
          gsap.ticker.remove(tick);
          lenis.destroy();
        }
      };
    }

    const update = () => void start(false).catch(() => undefined);
    // Give the first render and responsive hero image priority.
    const afterLoad = () => {
      introFrame = window.requestAnimationFrame(() => void start(true).catch(() => undefined));
    };
    if (document.readyState === "complete") {
      afterLoad();
    } else {
      window.addEventListener("load", afterLoad, { once: true });
    }
    preference.addEventListener("change", update);
    return () => {
      ++generation;
      window.removeEventListener("load", afterLoad);
      window.cancelAnimationFrame(introFrame);
      preference.removeEventListener("change", update);
      dispose?.();
    };
  }, []);

  return null;
}
