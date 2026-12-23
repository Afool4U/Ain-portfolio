"use client";

import { useEffect, useRef } from "react";

export default function Motion() {
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cursor = ring.current!;
    const hero = document.querySelector<HTMLElement>(".hero")!;
    const words = Array.from(
      hero.querySelectorAll<HTMLElement>(".salute, .signature"),
    );
    function illuminate(x: number, y: number) {
      for (const word of words) {
        const rect = word.getBoundingClientRect();
        const edge = rect.height * 0.16;
        const near =
          x >= rect.left - edge &&
          x <= rect.right + edge &&
          y >= rect.top - edge &&
          y <= rect.bottom + edge;
        word.toggleAttribute("data-lit", near);
        if (near) {
          word.style.setProperty("--spot-x", x - rect.left + "px");
          word.style.setProperty("--spot-y", y - rect.top + "px");
        }
      }
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0,
      visible = true;
    let point: { x: number; y: number } | null = null;
    let target: HTMLElement | null = null;
    function release() {
      target?.style.removeProperty("--mx");
      target?.style.removeProperty("--my");
      target = null;
    }
    function hide() {
      cancelAnimationFrame(frame);
      point = null;
      cursor.hidden = true;
      for (const word of words) word.removeAttribute("data-lit");
      release();
    }
    function sync() {
      document.documentElement.toggleAttribute("data-hidden", document.hidden);
      hero.classList.toggle("asleep", !visible || document.hidden);
      if (reduced.matches) hero.classList.remove("arrive");
      if (document.hidden || reduced.matches || !pointer.matches) hide();
    }
    function move(e: PointerEvent) {
      if (
        e.pointerType !== "mouse" ||
        !pointer.matches ||
        reduced.matches ||
        document.hidden
      )
        return hide();
      point = { x: e.clientX, y: e.clientY };
      update();
    }
    // Scrolling can change the target even when the pointer hasn't moved.
    function update() {
      if (!point) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!point) return;
        const element = document.elementFromPoint(point.x, point.y);
        if (!element || element.closest("dialog, input, textarea, iframe"))
          return hide();
        const active = element.closest<HTMLElement>("a,button,.tool");
        if (target !== active) release();
        target = active;
        let x = point.x,
          y = point.y;
        const label = active?.dataset.cursor || "";
        if (active && !label) {
          const rect = active.getBoundingClientRect();
          const dx = x - rect.left - rect.width / 2,
            dy = y - rect.top - rect.height / 2;
          const mx = Math.max(-6, Math.min(6, dx * 0.14));
          const my = Math.max(-5, Math.min(5, dy * 0.18));
          active.style.setProperty("--mx", mx + "px");
          active.style.setProperty("--my", my + "px");
          x -= mx;
          y -= my;
        }
        if (visible) {
          illuminate(point.x, point.y);
          hero.style.setProperty(
            "--px",
            (point.x / innerWidth - 0.5) * 38 + "px",
          );
          hero.style.setProperty(
            "--py",
            (point.y / innerHeight - 0.5) * 28 + "px",
          );
        }
        cursor.hidden = false;
        cursor.style.transform = `translate3d(${x}px,${y}px,0)`;
        cursor.dataset.mode = label ? "label" : active ? "hover" : "idle";
        if (cursor.firstElementChild?.textContent !== label)
          cursor.firstElementChild!.textContent = label;
      });
    }
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    viewport.observe(hero);
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          reveal.unobserve(target);
          if (reduced.matches || target.matches(":focus-within,:target"))
            continue;
          target.animate(
            [
              { opacity: 0, transform: "translateY(46px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 780, easing: "cubic-bezier(.2,.8,.18,1)" },
          );
        }
      },
      { rootMargin: "0px 0px -5%" },
    );
    document
      .querySelectorAll(".feature, .chapter")
      .forEach((node) => reveal.observe(node));
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    window.addEventListener("scroll", update);
    window.addEventListener("resize", hide);
    document.addEventListener("keydown", hide);
    reduced.addEventListener("change", sync);
    pointer.addEventListener("change", sync);
    return () => {
      hide();
      viewport.disconnect();
      delete document.documentElement.dataset.hidden;
      reveal.disconnect();
      document.removeEventListener("visibilitychange", sync);
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", hide);
      document.removeEventListener("keydown", hide);
      reduced.removeEventListener("change", sync);
      pointer.removeEventListener("change", sync);
    };
  }, []);
  return (
    <div ref={ring} className="cursor" hidden aria-hidden="true">
      <span />
    </div>
  );
}
