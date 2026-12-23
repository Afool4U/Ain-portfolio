"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { copy, siteName, type Locale } from "@/content/portfolio";
import { Icon } from "./Icon";

export default function Header({ locale }: { locale: Locale }) {
  const path = usePathname();
  const other = locale === "zh" ? "en" : "zh";
  const t = copy[locale];
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    try {
      localStorage.setItem("ain.locale", locale);
    } catch {
      /* Storage is optional. */
    }
  }, [locale]);
  useEffect(() => {
    if (!open) return;
    function close(e: Event) {
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        toggle.current?.focus();
      } else if (header.current?.contains(e.target as Node)) return;
      setOpen(false);
    }
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, [open]);

  function changeTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    try {
      localStorage.setItem("ain.theme", theme);
    } catch {
      /* Storage is optional. */
    }
  }
  return (
    <header ref={header} className="mast wrap">
      <Link
        href={`/${locale}/`}
        className="brand"
        onClick={() => setOpen(false)}
      >
        <b>
          Ain<span>.</span>
        </b>
        <span>{siteName}</span>
      </Link>
      <div className="switches">
        <a
          href={path.replace(/^\/(zh|en)/, "/" + other)}
          hrefLang={other}
          lang={other}
          onClick={(e) => {
            e.currentTarget.hash = location.hash;
          }}
        >
          <Icon name="globe" size={18} />
          {other === "en" ? "EN" : "中文"}
        </a>
        <button aria-label={t.theme} onClick={changeTheme} className="theme">
          <Icon name="moon" />
          <Icon name="sun" />
        </button>
        <button
          ref={toggle}
          className="mobile-menu"
          onClick={() => setOpen(!open)}
          aria-label={t.menu}
          aria-expanded={open}
          aria-controls="navigation"
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
      <nav id="navigation" data-open={open} onClick={() => setOpen(false)}>
        <Link href={`/${locale}/#work`}>{t.work}</Link>
        <Link href={`/${locale}/#lab`}>Lab</Link>
        <Link href={`/${locale}/about/`}>{t.about}</Link>
      </nav>
    </header>
  );
}
