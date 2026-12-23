"use client";
import { useEffect, useRef, useState } from "react";
import { Icon, Spark } from "./Icon";
import { copy, tools, type Locale } from "@/content/portfolio";

export function Skills({ locale }: { locale: Locale }) {
  const [paused, setPaused] = useState(false);
  const t = copy[locale];
  return (
    <div className="skills" data-paused={paused}>
      <div className="rail">
        {[0, 1, 2].map((n) => (
          <ul key={n} aria-hidden={n > 0}>
            {tools.map((tool) => (
              <li key={tool}>
                <Spark />
                {tool}
              </li>
            ))}
          </ul>
        ))}
      </div>
      <button
        onClick={() => setPaused(!paused)}
        aria-label={paused ? t.play : t.pause}
      >
        <Icon name={paused ? "play" : "pause"} size={18} />
      </button>
    </div>
  );
}

export function Welcome({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const hero = document.querySelector<HTMLElement>(".hero")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover:hover) and (pointer:fine)");
    let visible = true;
    function update() {
      hero.classList.toggle("asleep", document.hidden || !visible);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(hero);
    document.addEventListener("visibilitychange", update);
    let frame = 0;
    function move(e: PointerEvent) {
      if (!visible || reduced.matches || !fine.matches || document.hidden)
        return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        hero.style.setProperty(
          "--dx",
          (e.clientX / innerWidth - 0.5) * 14 + "px",
        );
        hero.style.setProperty(
          "--dy",
          (e.clientY / innerHeight - 0.5) * 10 + "px",
        );
      });
    }
    hero.addEventListener("pointermove", move);
    let timer: number | undefined;
    let introFrame = 0;
    try {
      if (
        !sessionStorage.getItem("ain.seen") &&
        !location.hash &&
        !scrollY &&
        !reduced.matches
      ) {
        introFrame = requestAnimationFrame(() => {
          dialog.showModal();
          try {
            sessionStorage.setItem("ain.seen", "1");
          } catch {
            /* Private browsing may restrict storage. */
          }
          timer = window.setTimeout(() => dialog.close(), 1050);
        });
      }
    } catch {
      dialog.close();
    }
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      hero.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(introFrame);
      clearTimeout(timer);
      dialog.close();
    };
  }, []);
  return (
    <dialog ref={ref} className="welcome" aria-label="Ain">
      <b>
        Ain<span>.</span>
      </b>
      <div />
      <button onClick={() => ref.current?.close()}>
        {copy[locale].skipIntro}
        <Icon name="arrow" size={16} />
      </button>
    </dialog>
  );
}
