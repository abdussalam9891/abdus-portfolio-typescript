"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";
import { useReducedMotion } from "@/lib/reduced-motion";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * A number that counts up from zero when it scrolls into view. The server
 * renders the real value (so it is right without JavaScript); the count only
 * runs if the number starts off-screen, so nobody sees it jump back to zero.
 */
export function CountUp({ value, className = "" }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const armed = useRef(false);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    if (el.getBoundingClientRect().top > window.innerHeight) {
      el.textContent = "0";
      armed.current = true;
    }
  }, [reduced]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || !armed.current) return;
    armed.current = false;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
