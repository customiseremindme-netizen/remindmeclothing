"use client";

import { useEffect, useRef } from "react";
import { MQ } from "@/lib/gsap";

/** A soft yellow circle that trails the mouse and grows over links. Desktop mouse only; off for reduced motion. */
export default function CursorFollower() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia(MQ.reduced).matches) return;
    let x = -100, y = -100, cx = -100, cy = -100, frame = 0;
    const loop = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      // Rest once it has caught up with the mouse; the next movement starts it again.
      const settled = Math.abs(x - cx) < 0.1 && Math.abs(y - cy) < 0.1;
      frame = settled ? 0 : requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (el.dataset.on !== "true") {
        cx = x;
        cy = y;
        el.dataset.on = "true";
      }
      frame ||= requestAnimationFrame(loop);
    };
    // Fires when something new is under the mouse, even if the page moved and the mouse didn't.
    const over = (e: PointerEvent) => {
      el.dataset.big = String(!!(e.target as Element).closest?.("a, button, [role='button'], summary, label, select"));
    };
    const leave = () => (el.dataset.on = "false");
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <div ref={ref} className="cursor-dot" aria-hidden="true" />;
}
