"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { copy, type Locale } from "@/content/portfolio";
import { Icon } from "./Icon";
import Flow from "./Flow";

export default function Welcome({ locale }: { locale: Locale }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; id: number } | null>(null);
  const ignoreClick = useRef(false);
  const timeout = useRef<number | undefined>(undefined);
  const t = copy[locale];

  function finish(animate = false) {
    const gate = dialog.current;
    if (!gate?.open) return;
    if (animate && gate.dataset.opening) return;
    try {
      sessionStorage.setItem("ain.seen", "1");
    } catch {
      /* Preferences are optional. */
    }
    const close = () => {
      gate.close();
      const title = document.querySelector<HTMLElement>(".hero h1");
      title?.focus({ preventScroll: true });
    };
    if (!animate || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.clearTimeout(timeout.current);
      close();
      return;
    }
    gate.dataset.opening = "true";
    gate.style.setProperty("--travel", "100%");
    document.querySelector(".hero")?.classList.add("arrive");
    timeout.current = window.setTimeout(close, 910);
  }

  useEffect(() => {
    const gate = dialog.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const skip = () => {
      if (motion.matches) finish();
    };
    try {
      if (
        !motion.matches &&
        !location.hash &&
        !scrollY &&
        !sessionStorage.getItem("ain.seen")
      ) {
        gate.showModal();
        gate.querySelector("button")?.focus({ preventScroll: true });
      }
    } catch {
      gate.close();
    }
    delete document.documentElement.dataset.intro;
    motion.addEventListener("change", skip);
    return () => {
      motion.removeEventListener("change", skip);
      clearTimeout(timeout.current);
      gate.close();
    };
  }, []);

  function track(e: PointerEvent<HTMLButtonElement>) {
    if (start.current?.id !== e.pointerId) return 0;
    const distance = e.clientX - start.current.x;
    if (Math.abs(distance) > 5) ignoreClick.current = true;
    const range = Math.max(
      1,
      e.currentTarget.clientWidth - e.currentTarget.clientHeight,
    );
    const ratio = Math.min(1, Math.max(0, distance / range));
    dialog.current?.style.setProperty("--travel", ratio * 100 + "%");
    return ratio;
  }
  function reset() {
    start.current = null;
    const gate = dialog.current!;
    delete gate.dataset.drag;
    if (!gate.dataset.opening) gate.style.removeProperty("--travel");
  }
  return (
    <dialog
      className="welcome"
      ref={dialog}
      aria-label="Ain · Portfolio"
      onCancel={(e) => {
        e.preventDefault();
        finish();
      }}
    >
      <Flow />
      <div className="gate-center">
        <b>
          Ain<span>.</span>
        </b>
        <button
          className="unlock"
          onClick={(e) => {
            if (!ignoreClick.current || e.detail === 0) finish(true);
          }}
          onPointerDown={(e) => {
            if (
              !e.isPrimary ||
              e.button !== 0 ||
              dialog.current?.dataset.opening
            )
              return;
            ignoreClick.current = false;
            start.current = { x: e.clientX, id: e.pointerId };
            e.currentTarget.setPointerCapture(e.pointerId);
            dialog.current!.dataset.drag = "true";
          }}
          onPointerMove={track}
          onPointerUp={(e) => {
            if (start.current?.id !== e.pointerId) return;
            const progress = track(e);
            if (progress >= 0.65) finish(true);
            reset();
          }}
          onLostPointerCapture={(e) => {
            if (start.current?.id === e.pointerId) reset();
          }}
        >
          <span className="track">
            <span>
              <Icon name="arrow" size={30} />
            </span>
          </span>
          <span className="hint">{t.unlock}</span>
          <span className="end" aria-hidden="true">
            <svg
              width="28"
              height="20"
              viewBox="0 0 28 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path opacity=".3" d="m1 4 6 6-6 6" />
              <path opacity=".6" d="m10 4 6 6-6 6" />
              <path d="m19 4 6 6-6 6" />
            </svg>
          </span>
        </button>
      </div>
      <button className="bypass" onClick={() => finish()}>
        {t.skipIntro}
        <Icon name="arrow" size={16} />
      </button>
    </dialog>
  );
}
