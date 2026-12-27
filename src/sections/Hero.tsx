import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import {
  ArrowUpRight,
  Bell,
  Layers,
  Mic,
  MousePointer2,
  Pause,
  Play,
  RotateCcw,
  Share2,
  Type,
} from "lucide-react";
import { profile, IS_SAMPLE } from "../data/profile";
import { blip, goTo, useMedia } from "../hooks";
import { useVoiceIntro } from "../hooks/useVoiceIntro";

/* HERO: "Untangle". p = 0 is complex (scattered), p = 1 is calm (organised). */
const WORDS = { first: "Designing", calm: "calm", rest: "into complex things." };

type Box = [x: number, y: number, w: number, h: number];
type Piece = {
  calm: Box;
  small: Box;
  mess: [x: number, y: number, rotate: number];
  className: string;
  body: ReactNode;
};

const wave = [18, 42, 28, 64, 36, 78, 52, 88, 44, 70, 30, 58, 22, 48, 34, 68];

/* ===== Intro paragraphs ===== */
const INTRO_PARAGRAPHS = [
  "Hi, I'm Priyanka — a product and UI designer who loves turning tangled ideas into clear, calm experiences.",
  "I care about the details most people overlook: how a button feels under the cursor, how a layout breathes, how motion guides attention without shouting.",
  "My work blends systems thinking with a soft, human aesthetic — grounded in typography, spacing, and rhythm.",
  "This little window is me: I design the calm, and I build the tools that make calm repeatable.",
];

const FULL_INTRO_TEXT = INTRO_PARAGRAPHS.join(" ");

const SPEECH_CHUNKS: string[] = INTRO_PARAGRAPHS.flatMap((p) =>
  p.split(/(?<=[.!?])\s+/).filter(Boolean),
);

const TYPING_INTERVAL_MS = 20;
const CHARS_PER_TICK = 2;

/* ===== Global gesture unlocker =====
   Fires ONCE on the first user interaction anywhere on the page.
   Speaks a silent utterance → unlocks speechSynthesis for the rest of the session. */
function useSpeechUnlock() {
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (unlocked) return;

    const unlock = () => {
      try {
        const u = new SpeechSynthesisUtterance(" ");
        u.volume = 0;
        window.speechSynthesis.speak(u);
        setUnlocked(true);
      } catch {
        /* ignore */
      }
      cleanup();
    };

    const cleanup = () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("scroll", unlock);
      window.removeEventListener("mousemove", unlock);
    };

    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });
    window.addEventListener("touchstart", unlock, { passive: true });
    window.addEventListener("scroll", unlock, { passive: true });
    window.addEventListener("mousemove", unlock, { passive: true });

    return cleanup;
  }, [unlocked]);

  return unlocked;
}

/* ===== Engine ===== */
type EngineState = "idle" | "running" | "done";

function useIntroEngine(shouldStart: boolean) {
  const voice = useVoiceIntro();
  const unlocked = useSpeechUnlock();

  const [state, setState] = useState<EngineState>("idle");
  const [typedText, setTypedText] = useState("");
  const [activeChunk, setActiveChunk] = useState(0);
  const [voicesReady, setVoicesReady] = useState(false);

  const charIdxRef = useRef(0);
  const chunkIdxRef = useRef(0);
  const typeTimerRef = useRef<number | null>(null);
  const startedRef = useRef(false);
  const pausedRef = useRef(false);
  const typingDoneRef = useRef(false);
  const speakingDoneRef = useRef(false);

  /* --- Voices --- */
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const load = () => {
      if (window.speechSynthesis.getVoices().length > 0) setVoicesReady(true);
    };
    load();
    window.speechSynthesis.onvoiceschanged = load;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  const pickVoice = useCallback(() => {
    const voices = window.speechSynthesis.getVoices();
    return (
      voices.find((v) =>
        /Samantha|Google US English|Microsoft Aria|Karen/i.test(v.name),
      ) ??
      voices.find((v) => v.lang.startsWith("en")) ??
      null
    );
  }, []);

  /* --- Speak one chunk (no cancel — let the queue chain naturally) --- */
  const speakChunk = useCallback(
    (text: string, onDone: () => void) => {
      if (!("speechSynthesis" in window)) return onDone();

      const u = new SpeechSynthesisUtterance(text);
      const v = pickVoice();
      if (v) u.voice = v;
      u.rate = 1;
      u.pitch = 1;
      u.volume = 1;

      u.onend = () => {
        if (pausedRef.current) return;
        onDone();
      };
      u.onerror = () => {
        if (pausedRef.current) return;
        onDone();
      };

      window.speechSynthesis.speak(u);
    },
    [pickVoice],
  );

  const maybeFinish = useCallback(() => {
    if (typingDoneRef.current && speakingDoneRef.current) {
      setState("done");
    }
  }, []);

  const runChunk = useCallback(
    (index: number) => {
      if (index >= SPEECH_CHUNKS.length) {
        speakingDoneRef.current = true;
        maybeFinish();
        return;
      }
      chunkIdxRef.current = index;
      setActiveChunk(index);

      speakChunk(SPEECH_CHUNKS[index], () => {
        if (pausedRef.current) return;
        runChunk(index + 1);
      });
    },
    [speakChunk, maybeFinish],
  );

  const startTyping = useCallback(() => {
    if (typeTimerRef.current) window.clearInterval(typeTimerRef.current);
    window.speechSynthesis?.cancel();

    charIdxRef.current = 0;
    chunkIdxRef.current = 0;
    typingDoneRef.current = false;
    speakingDoneRef.current = false;
    pausedRef.current = false;
    setTypedText("");
    setActiveChunk(0);
    setState("running");

    runChunk(0);

    typeTimerRef.current = window.setInterval(() => {
      if (pausedRef.current) return;
      charIdxRef.current = Math.min(
        charIdxRef.current + CHARS_PER_TICK,
        FULL_INTRO_TEXT.length,
      );
      setTypedText(FULL_INTRO_TEXT.slice(0, charIdxRef.current));

      if (charIdxRef.current >= FULL_INTRO_TEXT.length) {
        if (typeTimerRef.current) {
          window.clearInterval(typeTimerRef.current);
          typeTimerRef.current = null;
        }
        typingDoneRef.current = true;
        maybeFinish();
      }
    }, TYPING_INTERVAL_MS);
  }, [runChunk, maybeFinish]);

  const restart = useCallback(() => {
    startedRef.current = true;
    startTyping();
  }, [startTyping]);

  const pause = useCallback(() => {
    if (pausedRef.current) return;
    pausedRef.current = true;
    if (typeTimerRef.current) {
      window.clearInterval(typeTimerRef.current);
      typeTimerRef.current = null;
    }
    window.speechSynthesis?.cancel();
    setState((s) => (s === "running" ? "idle" : s));
  }, []);

  const resume = useCallback(() => {
    if (!pausedRef.current) return;
    pausedRef.current = false;
    if (state !== "idle") return;

    setState("running");

    if (!typingDoneRef.current) {
      typeTimerRef.current = window.setInterval(() => {
        if (pausedRef.current) return;
        charIdxRef.current = Math.min(
          charIdxRef.current + CHARS_PER_TICK,
          FULL_INTRO_TEXT.length,
        );
        setTypedText(FULL_INTRO_TEXT.slice(0, charIdxRef.current));
        if (charIdxRef.current >= FULL_INTRO_TEXT.length) {
          if (typeTimerRef.current) {
            window.clearInterval(typeTimerRef.current);
            typeTimerRef.current = null;
          }
          typingDoneRef.current = true;
          maybeFinish();
        }
      }, TYPING_INTERVAL_MS);
    }

    if (!speakingDoneRef.current) {
      runChunk(chunkIdxRef.current);
    }
  }, [state, runChunk, maybeFinish]);

  const toggle = useCallback(() => {
    if (state === "done") {
      restart();
      return;
    }
    if (pausedRef.current) resume();
    else pause();
  }, [state, restart, resume, pause]);

  /* --- Auto-start: wait for alignment + voices, then start automatically ---
     `unlocked` is in the dependency array so if the user interacts *after*
     alignment, speech starts as soon as the unlock fires. */
  useEffect(() => {
    if (!shouldStart || startedRef.current || !voicesReady) return;
    startedRef.current = true;
    const t = window.setTimeout(() => startTyping(), 350);
    return () => window.clearTimeout(t);
  }, [shouldStart, voicesReady, unlocked, startTyping]);

  /* Cleanup */
  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
      if (typeTimerRef.current) window.clearInterval(typeTimerRef.current);
    };
  }, []);

  return {
    supported: voice.supported,
    state,
    typedText,
    activeChunk,
    totalChunks: SPEECH_CHUNKS.length,
    isPaused: state === "idle" && startedRef.current,
    isRunning: state === "running",
    isDone: state === "done",
    toggle,
    restart,
  };
}

/* ===== Intro Window UI ===== */
function IntroWindow({ shouldStart }: { shouldStart: boolean }) {
  const {
    supported,
    typedText,
    activeChunk,
    totalChunks,
    isPaused,
    isRunning,
    isDone,
    toggle,
    restart,
  } = useIntroEngine(shouldStart);

  const status = isRunning
    ? `Reading ${Math.min(activeChunk + 1, totalChunks)}/${totalChunks}`
    : isDone
      ? "Done"
      : isPaused
        ? "Paused"
        : "Ready";

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#140b2e]/80 p-4 backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between text-xs">
        <span className="flex items-center gap-2">
          <span className="grid grid-cols-2 gap-[2px]">
            <i className="h-2 w-2 rounded-full bg-[#a855f7]" />
            <i className="h-2 w-2 rounded-full bg-[#c4b5fd]" />
            <i className="h-2 w-2 rounded-full bg-[#e9d5ff]" />
            <i className="h-2 w-2 rounded-full bg-[#7c3aed]" />
          </span>
          <b className="font-display text-[11px] font-semibold">
            Priyanka — Intro.fig
          </b>
        </span>
        <span className="flex items-center gap-2 text-muted">
          <Share2 size={13} />
          <Bell size={13} />
        </span>
      </div>

      {/* Typing Area */}
      <div className="my-4 flex-1 overflow-hidden rounded-lg border border-dashed border-[#c4b5fd]/40 bg-[#0a0618]/60 p-4">
        <div className="mono mb-2 text-[9px] text-[#c4b5fd]">LIVE INTRO</div>
        <p className="whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-ice">
          {typedText}
          {isRunning && (
            <span className="ml-0.5 inline-block h-3 w-1.5 animate-pulse bg-[#a855f7] align-middle" />
          )}
        </p>
      </div>

      {/* Waveform + controls */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggle}
          disabled={!supported}
          aria-label={
            isPaused ? "Resume intro" : isDone ? "Replay intro" : "Pause intro"
          }
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#5b21b6] text-white transition hover:scale-105 disabled:opacity-40"
        >
          {isDone ? (
            <RotateCcw size={13} />
          ) : isPaused ? (
            <Play size={14} className="ml-[1px]" />
          ) : (
            <Pause size={13} />
          )}
        </button>

        <button
          onClick={restart}
          aria-label="Restart intro"
          className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/15 text-muted transition hover:text-white"
        >
          <RotateCcw size={11} />
        </button>

        <div className="flex flex-1 items-center gap-[2px]">
          {wave.map((h, i) => (
            <i
              key={i}
              className={`flex-1 rounded-full bg-[#c4b5fd]/70 ${
                isRunning ? "animate-pulse" : ""
              }`}
              style={{
                height: `${h}%`,
                maxHeight: "20px",
                animationDelay: `${i * 60}ms`,
              }}
            />
          ))}
        </div>

        <span className="flex items-center gap-1 text-[10px] font-medium text-[#c4b5fd]">
          <Mic size={11} /> {status}
        </span>
      </div>
    </div>
  );
}

/* ===== Figma pieces ===== */
const pieces: Piece[] = [
  {
    calm: [3, 4, 94, 10],
    small: [4, 3, 92, 8],
    mess: [26, 76, -10],
    className: "glass",
    body: (
      <div className="flex h-full items-center justify-between px-4 text-xs">
        <span className="flex items-center gap-2">
          <span className="grid grid-cols-2 gap-[2px]">
            <i className="h-2 w-2 rounded-full bg-[#a855f7]" />
            <i className="h-2 w-2 rounded-full bg-[#c4b5fd]" />
            <i className="h-2 w-2 rounded-full bg-[#e9d5ff]" />
            <i className="h-2 w-2 rounded-full bg-[#7c3aed]" />
          </span>
          <b className="font-display text-[11px] font-semibold">
            Priyanka — Intro.fig
          </b>
        </span>
        <span className="flex items-center gap-3 text-muted">
          <Share2 size={13} />
          <Bell size={13} />
        </span>
      </div>
    ),
  },
  {
    calm: [3, 18, 26, 46],
    small: [4, 14, 44, 34],
    mess: [68, 6, 14],
    className: "bg-blue",
    body: (
      <div className="flex h-full flex-col items-center justify-center gap-2 p-3 text-center">
        {profile.photo ? (
          <img
            src={profile.photo}
            alt={profile.name}
            className="h-1/2 aspect-square rounded-full object-cover ring-2 ring-white/20"
          />
        ) : (
          <span className="grid h-14 w-14 place-items-center rounded-full bg-ice font-display font-extrabold text-bg">
            {profile.initials}
          </span>
        )}
        <b className="font-display text-sm leading-tight">
          Hi, I'm {profile.name.split(" ")[0]}
        </b>
        <span className="text-[10px] text-ice">Product & UI Designer</span>
      </div>
    ),
  },
  {
    calm: [31, 18, 42, 46],
    small: [4, 50, 92, 24],
    mess: [2, 38, -17],
    className: "glass",
    body: (
      <div className="relative flex h-full flex-col overflow-hidden p-4">
        <span className="mono">Canvas — Frame 01</span>
        <div className="relative mt-3 flex-1 rounded-lg border border-dashed border-[#c4b5fd]/60 bg-[#140b2e]/40">
          <span className="absolute -top-2.5 left-2 rounded bg-[#a855f7] px-1.5 py-[1px] text-[9px] font-semibold text-white">
            1440 × 900
          </span>
          <svg
            viewBox="0 0 200 120"
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            <path
              d="M20 90 C 60 20, 120 110, 180 40"
              fill="none"
              stroke="#a855f7"
              strokeWidth="1.5"
            />
            <circle cx="20" cy="90" r="3.5" fill="#e9d5ff" stroke="#7c3aed" strokeWidth="1.5" />
            <circle cx="180" cy="40" r="3.5" fill="#e9d5ff" stroke="#7c3aed" strokeWidth="1.5" />
          </svg>
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-[#a855f7] px-2 py-[2px] text-[9px] font-semibold text-white shadow-lg">
            <MousePointer2 size={10} /> Pen
          </span>
        </div>
        <div className="mt-2 flex items-center gap-3 text-[10px] text-muted">
          <span className="flex items-center gap-1">
            <Type size={11} /> Text
          </span>
          <span className="flex items-center gap-1">
            <Layers size={11} /> Layers
          </span>
        </div>
      </div>
    ),
  },
  {
    calm: [75, 18, 22, 21],
    small: [52, 14, 44, 16],
    mess: [8, 4, 21],
    className: "bg-ice text-bg",
    body: (
      <div className="grid h-full place-content-center text-center">
        <b className="font-display text-2xl sm:text-4xl">A</b>
        <span className="text-[10px]">Text tool · Bricolage</span>
      </div>
    ),
  },
  {
    calm: [75, 42, 22, 22],
    small: [52, 32, 44, 16],
    mess: [52, 66, 9],
    className: "glass",
    body: (
      <div className="flex h-full flex-col justify-between p-3">
        <div className="flex items-baseline gap-1.5">
          <span className="font-display text-lg font-bold leading-none">Aa</span>
          <span className="text-[10px] text-muted">Display</span>
        </div>
        <div className="flex gap-1.5">
          <i className="h-4 w-4 rounded-full bg-[#8b5cf6]" />
          <i className="h-4 w-4 rounded-full bg-[#c4b5fd]" />
          <i className="h-4 w-4 rounded-full bg-[#2e1065] border border-white/20" />
        </div>
      </div>
    ),
  },
  {
    calm: [3, 68, 45, 26],
    small: [4, 76, 92, 11],
    mess: [72, 40, -24],
    className: "glass",
    body: (
      <div className="flex h-full flex-col justify-center gap-1.5 px-4 text-xs">
        <span className="mono">About</span>
        <p className="line-clamp-2 text-[11px] leading-relaxed text-ice/90">
          I turn tangled ideas into clear, calm product experiences.
        </p>
      </div>
    ),
  },
];

/** One interface fragment that travels from its messy spot to its tidy slot. */
function Fragment({
  piece,
  p,
  i,
  small,
}: {
  piece: Piece;
  p: MotionValue<number>;
  i: number;
  small: boolean;
}) {
  const [x, y, w, h] = small ? piece.small : piece.calm;
  const [mx, my, r] = piece.mess;
  const left = useTransform(p, (v) => `${mx + (x - mx) * v}%`);
  const top = useTransform(p, (v) => `${my + (y - my) * v}%`);
  const rotate = useTransform(p, [0, 1], [r, 0]);
  return (
    <motion.div
      style={{ left, top, rotate, width: `${w}%`, height: `${h}%`, zIndex: i }}
      className={`absolute overflow-hidden rounded-xl shadow-2xl sm:rounded-2xl ${piece.className}`}
    >
      {piece.body}
    </motion.div>
  );
}

/** A knotted line that pulls straight as things get calmer. */
function Thread({ p }: { p: MotionValue<number> }) {
  const d = useTransform(p, (v) => {
    const mess = 1 - v;
    return Array.from({ length: 61 }, (_, i) => {
      const x = i * 20 + Math.sin(i * 2.7) * 70 * mess;
      const y = 100 + (Math.sin(i * 1.9) * 80 + Math.cos(i * 4.3) * 40) * mess;
      return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(" ");
  });
  const opacity = useTransform(p, [0, 1], [0.8, 0.2]);
  return (
    <svg
      viewBox="0 0 1200 200"
      preserveAspectRatio="none"
      className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-screen -translate-x-1/2 -translate-y-1/2 sm:h-56"
      aria-hidden
    >
      <motion.path
        d={d}
        style={{ strokeOpacity: opacity }}
        fill="none"
        stroke="#c4b5fd"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** `ready` turns true when the intro has finished. */
export function Hero({ ready }: { ready: boolean }) {
  const still = useReducedMotion();
  const small = useMedia("(max-width: 639px)");
  const p = useMotionValue(0);
  const [value, setValue] = useState(0);
  const [aligned, setAligned] = useState(false);

  useMotionValueEvent(p, "change", (v) => {
    setValue(Math.round(v * 100));
    if (v >= 0.98) setAligned(true);
  });

  useEffect(() => {
    if (!ready) return;
    if (still) {
      p.set(1);
      setAligned(true);
      return;
    }
    const run = animate(p, 1, {
      delay: 1.1,
      duration: 2.4,
      ease: [0.76, 0, 0.24, 1],
    });
    return () => run.stop();
  }, [ready, still]);

  const show = (delay: number) => ({
    initial: { opacity: 0, y: 40 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 },
    transition: { delay, duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section
      id="top"
      className="relative flex min-h-svh items-center overflow-hidden px-4 pb-10 pt-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,#5b21b6,transparent_65%)]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
        {/* LEFT */}
        <div className="relative z-10 text-center lg:text-left">
          <motion.p {...show(0.1)} className="mono">
            {profile.role}
            {IS_SAMPLE && " · sample content"}
          </motion.p>
          <h1 className="mt-4 font-display leading-[.9] tracking-[-.05em]">
            <motion.span
              {...show(0.2)}
              className="block text-[clamp(1.6rem,3.4vw,3rem)] font-light text-muted"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {WORDS.first}
            </motion.span>
            <motion.span
              {...show(0.3)}
              className="block bg-gradient-to-b from-ink to-blue-hi bg-clip-text pb-[.08em] text-[clamp(7rem,27vw,13rem)] font-extrabold text-transparent lg:text-[clamp(8rem,16vw,14rem)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {WORDS.calm}
            </motion.span>
            <motion.span
              {...show(0.45)}
              className="block text-[clamp(1.6rem,3.2vw,2.8rem)] font-bold"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {WORDS.rest}
            </motion.span>
          </h1>

          <motion.div {...show(0.6)} className="mt-6">
            <p className="mx-auto max-w-md text-muted lg:mx-0">{profile.intro}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3 lg:justify-start">
              <button
                className="btn btn-primary"
                onClick={() => {
                  blip();
                  goTo("work");
                }}
              >
                See the work <ArrowUpRight size={15} />
              </button>
              <button
                className="btn"
                onClick={() => {
                  blip();
                  goTo("contact");
                }}
              >
                Get in touch
              </button>
            </div>
          </motion.div>
        </div>

        {/* RIGHT */}
        <motion.div {...show(0.5)} className="relative mx-auto w-full">
          <Thread p={p} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1.25fr_1fr]">
            <div
              className="relative aspect-square w-full sm:aspect-[4/5]"
              aria-label="Figma-style pieces organising"
              role="img"
            >
              {pieces.map((piece, i) => (
                <Fragment key={i} piece={piece} p={p} i={i} small={small} />
              ))}
            </div>

            <div className="relative min-h-[300px] sm:min-h-0">
              <IntroWindow shouldStart={aligned} />
            </div>
          </div>

         
        </motion.div>
      </div>
    </section>
  );
}