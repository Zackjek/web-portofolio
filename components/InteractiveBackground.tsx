"use client";

import { useEffect, useRef } from "react";

const ORB_RADIUS = 320;

export default function InteractiveBackground() {
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reducedMotion) return;

    const orb = orbRef.current;
    if (!orb) return;

    let frame = 0;
    let ticking = false;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.2;
    let pauseUntil = 0;

    const applyTransform = () => {
      ticking = false;
      orb.style.transform = `translate3d(${targetX - ORB_RADIUS}px, ${targetY - ORB_RADIUS}px, 0)`;
    };

    frame = window.requestAnimationFrame(applyTransform);

    const handleScroll = () => {
      pauseUntil = performance.now() + 120;
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (ticking || performance.now() < pauseUntil) return;
      ticking = true;
      frame = window.requestAnimationFrame(applyTransform);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div className="ambient-layer fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="ambient-backdrop absolute inset-0" />
      <div ref={orbRef} className="pointer-orb" />
      <div className="noise-surface absolute inset-0" />
    </div>
  );
}
