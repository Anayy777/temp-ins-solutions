"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { themeSwitching } from "@/lib/theme";
import { navigation } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const targets = navigation
      .map(([, href]) => document.querySelector(href))
      .filter((el): el is Element => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(`#${hit.target.id}`);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        toggle.current?.focus();
      } else if (header.current?.contains(e.target as Node)) return;
      setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, [open]);

  return (
    <header className="header" ref={header}>
      <div className="container header-inner">
        <a className="brand" href="#home" aria-label="Insight Buzz home">
          <Image
            className="logo-light"
            src="/media/logo.png"
            alt="Insight Buzz"
            width={1086}
            height={309}
            // Only the logo that is actually shown is fetched first; with the
            // theme fixed to dark, that is the white one below.
            preload={themeSwitching}
          />
          <Image
            className="logo-dark"
            src="/media/logo-dark.png"
            alt="Insight Buzz"
            width={1086}
            height={309}
            preload={!themeSwitching}
          />
        </a>
        {themeSwitching && <ThemeToggle />}
        <button
          ref={toggle}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path
              d={open ? "M4 4l12 12M16 4L4 16" : "M3 6h14M3 10h14M3 14h14"}
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </button>
        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={open ? "navigation is-open" : "navigation"}
        >
          {navigation.map(([name, href]) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
          <a
            className="button small"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Let’s talk <span aria-hidden="true">→</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
