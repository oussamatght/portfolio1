"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { projects } from "@/lib/data";
import { Glyph } from "./Glyph";
import { Arrow } from "./ui";

/** Desktop: pinned, scrolls sideways with the page. Touch, small or reduced motion: a normal swipe row. */
export function Projects() {
  const outer = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const o = outer.current!, v = view.current!, t = track.current!;
    const mq = matchMedia("(min-width: 900px) and (min-height: 480px) and (prefers-reduced-motion: no-preference)");
    let max = 0;
    let raf = 0;
    const place = () => {
      raf = 0;
      if (!mq.matches) return;
      t.style.transform = `translate3d(${-Math.min(max, Math.max(0, -o.getBoundingClientRect().top))}px,0,0)`;
    };
    const measure = () => {
      o.classList.toggle("pinned", mq.matches);
      if (!mq.matches) { o.style.height = ""; t.style.transform = ""; return; }
      max = t.scrollWidth - v.clientWidth;
      o.style.height = `${v.offsetHeight + max}px`;
      place();
    };
    const onScroll = () => { raf ||= requestAnimationFrame(place); };
    // Tabbing to a card that is off screen moves the page to it.
    const onFocus = (e: FocusEvent) => {
      if (!mq.matches || !(e.target as HTMLElement).matches(":focus-visible")) return;
      const card = (e.target as HTMLElement).closest("li")!;
      v.scrollLeft = 0;
      window.scrollTo({ top: o.getBoundingClientRect().top + scrollY + Math.min(max, card.offsetLeft - 24), behavior: "instant" });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(v);
    mq.addEventListener("change", measure);
    addEventListener("scroll", onScroll, { passive: true });
    t.addEventListener("focusin", onFocus);
    measure();
    return () => {
      ro.disconnect(); cancelAnimationFrame(raf); mq.removeEventListener("change", measure);
      removeEventListener("scroll", onScroll); t.removeEventListener("focusin", onFocus);
    };
  }, []);

  return (
    <div className="pj" ref={outer}>
      <div className="pj-view" ref={view}>
        <ul className="pj-track" ref={track}>
          {projects.map((p, i) => (
            <li key={p.id} className={`card t${i % 3}`}>
              <div className={`card-shot${p.phone ? " phone" : ""}`}>
                {p.back && <span className="frame back"><Image src={p.back} alt="" width={1600} height={899} sizes="700px" /></span>}
                <span className="frame">
                  <Image src={p.image} alt={`${p.name} screenshot`} width={p.phone ? 573 : 1600} height={p.phone ? 1280 : 899} sizes={p.phone ? "300px" : "(max-width: 900px) 90vw, 800px"} />
                </span>
              </div>
              <div className="card-panel">
                <div className="card-stat"><strong>{p.stat}</strong><span>{p.statLabel}</span></div>
                <div className="card-main">
                  <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  <h3>{p.title}</h3>
                  <dl>
                    <div><dt>Type</dt><dd>{p.type}</dd></div>
                    <div><dt>Year</dt><dd>{p.year}</dd></div>
                    {p.secondary && <div><dt>Also</dt><dd><a href={p.secondary.href} target="_blank" rel="noopener noreferrer" aria-label={`${p.name}: ${p.secondary.label}`}>{p.secondary.label}</a></dd></div>}
                  </dl>
                </div>
                <a className="card-tile" href={p.primary.href} target="_blank" rel="noopener noreferrer" aria-label={`${p.name}: ${p.primary.label}`}>
                  <Glyph name={p.glyph} size={77} />
                  <span>{p.name}</span>
                  <small>{p.primary.label} <Arrow size={10} /></small>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
