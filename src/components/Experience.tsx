"use client";
import { useState } from "react";
import { experience } from "@/lib/data";
import { Glyph } from "./Glyph";
import { Slabs } from "./Iso";

export function Experience() {
  const [active, setActive] = useState(0);
  return (
    <div className="xp">
      <div className="xp-list">
        {experience.map((e, i) => (
          <div key={e.org} className={`xp-item${i === active ? " on" : ""}`}>
            <h3>
              <button aria-expanded={i === active} aria-controls={`xp-${i}`} onClick={() => setActive(i)}>
                <Glyph name={e.glyph} size={20} /><span>{e.role}<small>{e.org}</small></span><em>{e.period}</em>
              </button>
            </h3>
            <div className="xp-body" id={`xp-${i}`} inert={i !== active}>
              <div><ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul></div>
            </div>
          </div>
        ))}
      </div>
      <div className="xp-art"><Slabs count={experience.length} active={active} /></div>
    </div>
  );
}
