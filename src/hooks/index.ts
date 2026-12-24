import { useEffect, useState } from "react";

/** True when a CSS media query matches, and updates live. */
export function useMedia(query: string) {
  const [match, set] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => set(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, [query]);
  return match;
}

/* Tiny synthesised UI sounds (no audio files). Muted until the visitor turns them on. */
let enabled = false;
let ctx: AudioContext | undefined;
export const setSound = (on: boolean) => {
  enabled = on;
  if (on) { ctx ??= new AudioContext(); void ctx.resume(); }
};
export function blip(freq = 520, length = 0.07) {
  if (!enabled || !ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(freq * 1.5, t + length);
  g.gain.setValueAtTime(0.05, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + length);
  o.connect(g).connect(ctx.destination);
  o.start(t); o.stop(t + length);
}

/** Smooth-scroll to a section id. Uses Lenis when it is running. */
export function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as any).__lenis;
  if (lenis) lenis.scrollTo(el, { offset: id === "top" ? 0 : -10 });
  else el.scrollIntoView({ behavior: "auto" });
}
