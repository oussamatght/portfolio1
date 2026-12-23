"use client";
import { useEffect, useRef, useState } from "react";
import { CV_FR_PATH, CV_PATH, nav, profile } from "@/lib/data";
import { Glyph } from "./Glyph";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const root = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach((n) => { const el = document.querySelector(n.href); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    const focus = (e: FocusEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("keydown", key);
    document.addEventListener("focusin", focus);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("focusin", focus); };
  }, [open]);

  return (
    <>
      <div className={`scrim${open ? " on" : ""}`} onClick={() => setOpen(false)} />
      <header ref={root} className={`nav${open ? " open" : ""}`}>
        <div className="nav-bar">
          <button ref={toggle} className="nav-dots" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <span>{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</span>
          </button>
          <a className="logo" href="#home" onClick={() => setOpen(false)}><Glyph name="mark" size={24} /> Oussama</a>
          <a className="nav-msg" href="#contact" aria-label="Contact me" onClick={() => setOpen(false)}>
            <svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true"><path fill="currentColor" d="M1 1h13v10H8l-3 3v-3H1z" /><path stroke="#2b2b2b" strokeWidth="1.5" d="M7.5 3.5v5M5 6h5" /></svg>
          </a>
        </div>
        <div className="nav-panel" id="menu" inert={!open}>
          <nav aria-label="Main">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className={active === n.href ? "on" : ""} aria-current={active === n.href ? "true" : undefined} onClick={() => setOpen(false)}>{n.label}</a>
            ))}
            <a href={CV_PATH} download onClick={() => setOpen(false)}>CV in English</a>
            <a href={CV_FR_PATH} lang="fr" download onClick={() => setOpen(false)}>CV en français</a>
          </nav>
          <p className="nav-foot"><a href={`mailto:${profile.email}`}>{profile.email}</a><br />Algiers, Algeria</p>
        </div>
      </header>
    </>
  );
}
