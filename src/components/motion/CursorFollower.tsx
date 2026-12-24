"use client";

import { useEffect, useRef } from "react";
import { MQ } from "@/lib/gsap";

const CLICKABLE = "a, button, [role='button'], summary, label, select";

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
    let big = false;
    const fit = (target: EventTarget | null) => {
      const next = !!(target as Element | null)?.closest?.(CLICKABLE);
      if (next !== big) el.dataset.big = String((big = next));
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      fit(e.target);
      x = e.clientX;
      y = e.clientY;
      if (el.dataset.on !== "true") {
        cx = x;
        cy = y;
        el.dataset.on = "true";
      }
      frame ||= requestAnimationFrame(loop);
    };
    // The page can also change under a still mouse: a scroll, or a button that disappears once it is clicked.
    // Links fly past while scrolling, so wait for one that stays. Otherwise the circle would keep pulsing.
    let pause = 0;
    const over = (e: PointerEvent) => {
      window.clearTimeout(pause);
      pause = window.setTimeout(fit, 120, e.target);
    };
    const leave = () => (el.dataset.on = "false");
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(pause);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} className="cursor-dot" aria-hidden="true">
      <span />
    </div>
  );
}
