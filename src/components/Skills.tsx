"use client";
import { useState } from "react";
import { skills } from "@/lib/data";
import { Glyph } from "./Glyph";

export function Skills() {
  const [i, setI] = useState(0);
  const s = skills[i];
  return (
    <div className="skills wrap">
      <div className="skills-info" id="skill-panel">
        <div className="skills-glyph" key={s.name}><Glyph name={s.glyph} size={176} gap={0.14} /></div>
        <dl>
          <div><dt>What I do</dt><dd>{s.text}</dd></div>
          <div><dt>What I use</dt><dd><ul>{s.items.map((t) => <li key={t}>{t}</li>)}</ul></dd></div>
        </dl>
      </div>
      <div className="skills-list" role="group" aria-label="Skill areas">
        {skills.map((k, n) => (
          <button key={k.name} aria-pressed={n === i} aria-controls="skill-panel" onClick={() => setI(n)} onPointerEnter={(e) => e.pointerType === "mouse" && setI(n)}>
            {k.name}<sup aria-hidden="true">0{n + 1}</sup>
          </button>
        ))}
      </div>
    </div>
  );
}
