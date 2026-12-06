"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export default function PageMotion() {
  const pathname = usePathname();
  const progressRef = useRef<HTMLDivElement>(null);
  const backToTopRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section"),
    );

    let scrollable = 0;
    let backToTopVisible = false;
    let scrollTicking = false;
    let measureFrame = 0;
    let scrollFrame = 0;

    const applyScrollProgress = () => {
      scrollTicking = false;
      const y = window.scrollY;
      const progress =
        scrollable > 0 ? Math.min(Math.max(y / scrollable, 0), 1) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scale3d(${progress}, 1, 1)`;
      }

      const nextVisible = y > 720;
      if (nextVisible !== backToTopVisible) {
        backToTopVisible = nextVisible;
        if (backToTopRef.current) {
          backToTopRef.current.dataset.visible = nextVisible ? "true" : "false";
        }
      }
    };

    const measure = () => {
      scrollable = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        0,
      );
      applyScrollProgress();
    };

    const scheduleMeasure = () => {
      window.cancelAnimationFrame(measureFrame);
      measureFrame = window.requestAnimationFrame(measure);
    };

    const onScroll = () => {
      if (scrollTicking) return;
      scrollTicking = true;
      scrollFrame = window.requestAnimationFrame(applyScrollProgress);
    };

    measureFrame = window.requestAnimationFrame(measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", scheduleMeasure, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleMeasure)
        : null;
    if (resizeObserver && document.body) {
      resizeObserver.observe(document.body);
    }

    if (prefersReducedMotion) {
      return () => {
        window.cancelAnimationFrame(measureFrame);
        window.cancelAnimationFrame(scrollFrame);
        resizeObserver?.disconnect();
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", scheduleMeasure);
      };
    }

    root.classList.add("motion-ready");

    const revealSection = (section: HTMLElement) => {
      section.classList.add("is-visible");
      const cleanup = (event: TransitionEvent) => {
        if (event.target !== section) return;
        section.removeEventListener("transitionend", cleanup);
        section.classList.remove("scroll-reveal", "is-visible");
      };
      section.addEventListener("transitionend", cleanup);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealSection(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px 48px 0px", threshold: 0.01 },
    );

    const revealCutoff = window.innerHeight * 0.96;
    sections.forEach((section, index) => {
      if (index === 0 || section.getBoundingClientRect().top < revealCutoff) {
        return;
      }
      section.classList.add("scroll-reveal");
      observer.observe(section);
    });

    return () => {
      window.cancelAnimationFrame(measureFrame);
      window.cancelAnimationFrame(scrollFrame);
      resizeObserver?.disconnect();
      observer.disconnect();
      root.classList.remove("motion-ready");
      sections.forEach((section) =>
        section.classList.remove("scroll-reveal", "is-visible"),
      );
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", scheduleMeasure);
    };
  }, [pathname]);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[70] h-[2px] pointer-events-none" aria-hidden="true">
        <div
          ref={progressRef}
          className="page-progress h-full origin-left scale-x-0"
        />
      </div>
      <button
        ref={backToTopRef}
        type="button"
        data-visible="false"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="back-to-top fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full border border-white/12 bg-[#0a1015] text-lime-300 shadow-lg hover:-translate-y-1 hover:border-lime-300/45"
        aria-label="Back to top"
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      </button>
    </>
  );
}
