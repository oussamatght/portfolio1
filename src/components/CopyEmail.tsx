"use client";
import { useState } from "react";
import { profile } from "@/lib/data";

export function CopyEmail() {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setState("ok"); } catch { setState("fail"); }
    setTimeout(() => setState("idle"), 2500);
  };
  return (
    <button className="tlink" onClick={copy}>
      <span aria-live="polite">{state === "ok" ? "Email copied" : state === "fail" ? profile.email : "Copy email"}</span>
    </button>
  );
}
