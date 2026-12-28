import { Component, lazy, Suspense, useEffect, useRef, type ReactNode } from "react";
import { motion } from "motion/react";
import { introWords } from "../data/intro";

const IntroScene = lazy(() => import("./IntroScene"));

/** If the 3D scene crashes, skip straight to the site. */
class Guard extends Component<
  { onFail: () => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function Intro({ onDone }: { onDone: () => void }) {
  const words = useRef<HTMLDivElement>(null);
  const stripes = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const safety = setTimeout(onDone, 20000);
    const key = (e: KeyboardEvent) => e.key === "Escape" && onDone();
    const nav = (e: Event) =>
      (e.target as Element).closest("header a, header nav button") && onDone();
    addEventListener("keydown", key);
    addEventListener("click", nav, true);
    return () => {
      clearTimeout(safety);
      removeEventListener("keydown", key);
      removeEventListener("click", nav, true);
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-30 overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      aria-hidden
      style={{
        background:
          "radial-gradient(circle at 50% 40%, #3b1580 0%, #1e0947 45%, #09041a 100%)",
      }}
    >
      {/* Background intro words */}
      <div
        ref={words}
        className="pointer-events-none absolute inset-0 flex flex-col justify-center px-[5vw] font-display text-[13vw] font-extrabold leading-[.95] tracking-[-.05em] text-[#e9d5ff]/20"
      >
        <span className="block">{introWords[0]}</span>
        <span className="block self-end">{introWords[1]}</span>
      </div>

      {/* 3D Card scene */}
      <div className="absolute inset-0">
        <Guard onFail={onDone}>
          <Suspense fallback={null}>
            <IntroScene words={words} stripes={stripes} onDone={onDone} />
          </Suspense>
        </Guard>
      </div>

      {/* Closing stripes */}
      <div
        ref={stripes}
        className="pointer-events-none absolute inset-0 flex flex-col"
      >
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="flex-1 origin-bottom bg-[#09041a]"
            style={{ transform: "scaleY(0)" }}
          />
        ))}
      </div>
    </motion.div>
  );
}