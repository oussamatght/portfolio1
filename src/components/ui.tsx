import type { ReactNode } from "react";

export function Arrow({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <path d="M2 10 10 2M3.5 2H10v6.5" />
    </svg>
  );
}

type LinkProps = { href: string; children: ReactNode; download?: boolean; className?: string };
const ext = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

export function Button({ href, children, download }: LinkProps) {
  return (
    <a className="btn" href={href} download={download} {...ext(href)}>
      <span className="btn-ico"><Arrow /></span>
      <span>{children}</span>
    </a>
  );
}

export function TextLink({ href, children, download, className = "" }: LinkProps) {
  return (
    <a className={`tlink ${className}`} href={href} download={download} {...ext(href)}>{children}</a>
  );
}

/** Splits copy into words that light up one after another when scrolled into view. */
export function Words({ children, className = "" }: { children: string; className?: string }) {
  return (
    <p className={`words ${className}`} data-reveal>
      {children.split(" ").map((w, i) => (
        <span key={i} style={{ transitionDelay: `${i * 28}ms` }}>{w} </span>
      ))}
    </p>
  );
}

export function Corners() {
  return <span className="corners" aria-hidden="true"><i /><i /><i /><i /></span>;
}

export function Spark() {
  return (
    <svg className="spark" width="76" height="76" viewBox="0 0 76 76" fill="currentColor" aria-hidden="true">
      {[[37, 1], [37, 10], [37, 65], [37, 74], [1, 37], [10, 37], [19, 37], [55, 37], [64, 37], [73, 37], [18, 18], [56, 18], [18, 56], [56, 56], [37, 19], [37, 37], [37, 55]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="2" height="2" style={{ animationDelay: `${(i % 6) * 0.2}s` }} />
      ))}
    </svg>
  );
}

export function Marquee({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {items.map((t) => <li key={t}>{t}<span aria-hidden="true">+</span></li>)}
    </ul>
  );
  return <div className={`marquee${reverse ? " rev" : ""}`}><div className="marquee-in">{row(false)}{row(true)}</div></div>;
}
