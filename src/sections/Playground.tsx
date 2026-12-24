import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Moon, Wifi, Bluetooth, Sun, Volume2, Check, Loader2, Heart, Airplay } from "lucide-react";
import { MacWindow } from "../components/MacWindow";
import { blip } from "../hooks";

/** iOS-style tall slider: drag, click or use arrow keys. */
function Tall({ label, value, onChange, icon }: { label: string; value: number; onChange: (n: number) => void; icon: ReactNode }) {
  return (
    <label className="glass relative block h-48 w-20 overflow-hidden rounded-[2rem]">
      <span className="absolute inset-x-0 bottom-0 bg-ink/90" style={{ height: `${value}%` }} />
      <span className="absolute inset-x-0 bottom-4 grid place-items-center text-blue mix-blend-normal">{icon}</span>
      <input type="range" min={8} max={100} value={value} onChange={e => onChange(+e.target.value)} aria-label={label} className="tall" />
    </label>
  );
}

export function Playground() {
  const [on, setOn] = useState({ focus: false, wifi: true, bt: false, air: false });
  const [light, setLight] = useState(70);
  const [vol, setVol] = useState(45);
  const [radius, setRadius] = useState(24);
  const [send, setSend] = useState<"idle" | "busy" | "done">("idle");
  const [liked, setLiked] = useState(false);
  const [stack, setStack] = useState([0, 1, 2]);

  const Round = ({ k, label, icon }: { k: keyof typeof on; label: string; icon: ReactNode }) => (
    <button onClick={() => { setOn({ ...on, [k]: !on[k] }); blip(on[k] ? 380 : 760); }} aria-pressed={on[k]} aria-label={label}
      className="glass grid h-20 w-20 place-items-center rounded-full transition active:scale-90 aria-pressed:!bg-blue">{icon}</button>
  );
  const run = () => { setSend("busy"); blip(); setTimeout(() => { setSend("done"); blip(900, 0.15); }, 1200); setTimeout(() => setSend("idle"), 2800); };

  return (
    <section id="playground" className="wrap">
      <p className="mono">Playground</p>
      <h2 className="h2">Touch things.</h2>
      <div className="grid gap-6 lg:grid-cols-2">
        <MacWindow title="Control Centre">
          <div className="flex flex-wrap items-center justify-center gap-5 p-7 transition-[filter]" style={{ filter: `brightness(${0.55 + light / 155})`, background: on.focus ? "radial-gradient(circle,#2a1f5c,transparent 70%)" : "radial-gradient(circle at 30% 20%,#2864d955,transparent 70%)" }}>
            <div className="grid grid-cols-2 gap-3">
              <Round k="focus" label="Focus" icon={<Moon />} /><Round k="wifi" label="Wi-Fi" icon={<Wifi />} />
              <Round k="bt" label="Bluetooth" icon={<Bluetooth />} /><Round k="air" label="AirPlay" icon={<Airplay />} />
            </div>
            <Tall label="Brightness" value={light} onChange={setLight} icon={<Sun />} />
            <Tall label="Volume" value={vol} onChange={setVol} icon={<Volume2 />} />
          </div>
        </MacWindow>

        <MacWindow title="Component states">
          <div className="grid min-h-full place-content-center justify-items-center gap-6 p-7">
            <button onClick={run} disabled={send !== "idle"} className="btn btn-primary w-48 justify-center" aria-live="polite">
              {send === "idle" ? "Publish design" : send === "busy" ? <><Loader2 size={16} className="animate-spin" />Publishing</> : <><Check size={16} />Published</>}
            </button>
            <motion.button whileTap={{ scale: 0.7 }} onClick={() => { setLiked(!liked); blip(820); }} aria-pressed={liked} aria-label="Like" className="glass rounded-full p-4">
              <motion.span key={String(liked)} initial={{ scale: 0.3 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 10 }} className="block">
                <Heart fill={liked ? "#65A5FF" : "none"} color={liked ? "#65A5FF" : "#F1F5FC"} />
              </motion.span>
            </motion.button>
            <label className="mono text-center">Corner radius token: {radius}px
              <input type="range" min={0} max={40} value={radius} onChange={e => setRadius(+e.target.value)} className="mt-2 block w-60 accent-[#65A5FF]" />
            </label>
            <div className="flex gap-3">{["Card", "Chip", "Input"].map(t => <div key={t} className="border border-blue-hi bg-navy px-5 py-4 text-sm" style={{ borderRadius: radius }}>{t}</div>)}</div>
          </div>
        </MacWindow>

        <MacWindow title="Mini prototype — swipe the cards" className="lg:col-span-2">
          <div className="relative mx-auto h-72 w-full max-w-sm">
            <AnimatePresence>
              {stack.map((id, pos) => (
                <motion.button key={id} drag={pos === 0 ? "x" : false} dragSnapToOrigin
                  onDragEnd={(_, i) => { if (Math.abs(i.offset.x) > 90) { setStack([...stack.slice(1), id]); blip(); } }}
                  onClick={e => { if (e.detail === 0) { setStack([...stack.slice(1), id]); blip(); } }}
                  animate={{ y: pos * 16, scale: 1 - pos * 0.06, zIndex: 3 - pos }} whileDrag={{ rotate: 6 }}
                  className="absolute inset-x-6 top-6 h-52 cursor-grab touch-pan-y rounded-3xl border border-line p-6 text-left shadow-xl"
                  style={{ background: ["#2864D9", "#11243D", "#35508c"][id] }}>
                  <p className="mono !text-ice">Today · task {id + 1}/3</p>
                  <p className="mt-6 font-display text-3xl font-extrabold">{["Interview 2 users", "Sketch 3 layouts", "Fix focus states"][id]}</p>
                  <p className="mt-4 text-sm text-ice">Swipe sideways (or press Enter)</p>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </MacWindow>
      </div>
    </section>
  );
}
