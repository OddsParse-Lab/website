"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import styles from "./top-trader-badge.module.css";

export function TopTraderBadge({ children, className }: { children: ReactNode; className: string }) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const tooltip = useRef<HTMLDivElement>(null);
  const pinned = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<{ left: number; top: number } | null>(null);

  function clearTimer() { if (timer.current) clearTimeout(timer.current); }
  function close() { clearTimer(); pinned.current = false; setOpen(false); }
  function enter() { clearTimer(); setOpen(true); }
  function leave() {
    clearTimer();
    if (!pinned.current && !trigger.current?.matches(":focus-visible")) {
      timer.current = setTimeout(() => setOpen(false), 120);
    }
  }

  useLayoutEffect(() => {
    if (!open) { setPosition(null); return; }
    function place() {
      if (!trigger.current || !tooltip.current) return;
      const rect = trigger.current.getBoundingClientRect();
      const box = tooltip.current.getBoundingClientRect();
      const left = Math.max(16, Math.min(rect.left + rect.width / 2 - box.width / 2, window.innerWidth - box.width - 16));
      const below = rect.bottom + 10;
      const top = below + box.height <= window.innerHeight - 16 ? below : Math.max(16, rect.top - box.height - 10);
      setPosition({ left, top });
    }
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => { window.removeEventListener("resize", place); window.removeEventListener("scroll", place, true); };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!trigger.current?.contains(event.target as Node) && !tooltip.current?.contains(event.target as Node)) close();
    }
    function escape(event: KeyboardEvent) { if (event.key === "Escape") close(); }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [open]);
  useEffect(() => () => clearTimer(), []);

  return <>
    <button ref={trigger} type="button" className={`${className} ${styles.trigger}`}
      aria-label="About the Top Trader badge" aria-expanded={open} aria-describedby={open ? id : undefined}
      onPointerEnter={event => { if (event.pointerType !== "touch") enter(); }} onPointerLeave={leave}
      onFocus={() => { if (trigger.current?.matches(":focus-visible")) enter(); }} onBlur={close}
      onClick={() => { clearTimer(); pinned.current = !pinned.current; setOpen(pinned.current); }}>
      {children}
    </button>
    {open && createPortal(<div ref={tooltip} id={id} role="tooltip" className={styles.tooltip}
      style={{ left: position?.left ?? 0, top: position?.top ?? 0, visibility: position ? "visible" : "hidden" }}
      onPointerEnter={enter} onPointerLeave={leave}>
      <strong>Top Trader</strong>
      <p>Kalshi awards this badge to traders in the <b>top 0.1% by lifetime profit</b> who also meet its performance and trading activity requirements.</p>
    </div>, document.body)}
  </>;
}
