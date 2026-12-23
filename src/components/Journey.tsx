"use client";
import { useEffect, useRef, useState } from "react";
import { journey } from "@/lib/data";
import { Spark } from "./ui";

export function Journey() {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-50% 0px -49% 0px" },
    );
    root.current!.querySelectorAll("li").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className="jr wrap">
      <ol ref={root}>
        {journey.map((j, i) => (
          <li key={j.title} data-i={i} className={i === active ? "on" : ""}>
            <Spark />
            <h3><span className="tag">{j.mark}</span> {j.title}</h3>
            <p>{j.text}</p>
          </li>
        ))}
      </ol>
      <div className="jr-rule" aria-hidden="true">
        <div>
          {journey.map((j, i) => (
            <div key={j.title} className={i === active ? "on" : ""}><b>{journey[i - 1]?.mark === j.mark ? "" : j.mark}</b><i /><i /></div>
          ))}
        </div>
      </div>
    </div>
  );
}
