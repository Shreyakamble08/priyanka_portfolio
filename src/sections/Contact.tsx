import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUp, ArrowUpRight, Copy, Check, FileDown, Mail } from "lucide-react";
import { contact, profile, IS_SAMPLE } from "../data/profile";
import { links } from "../components/Nav";
import { MacWindow } from "../components/MacWindow";
import { blip, goTo } from "../hooks";

const socials = () => [["LinkedIn", contact.linkedin], ["Behance", contact.behance], ["Dribbble", contact.dribbble]].filter(s => s[1]);

export function Contact() {
  const [copied, set] = useState(false);
  const copy = () => navigator.clipboard?.writeText(contact.email).then(() => { set(true); blip(900); setTimeout(() => set(false), 1800); }).catch(() => {});
  return (
    <section id="contact" className="relative overflow-hidden">
      {/* the light ribbon closes the story */}
      <svg viewBox="0 0 1200 600" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        {[0, 1, 2, 3, 4].map(k => <motion.path key={k} d={`M-50 ${420 + k * 18} C 250 ${80 + k * 30}, 480 ${640 - k * 20}, 700 ${300 + k * 14} S 1050 ${60 + k * 36}, 1260 ${220 + k * 20}`} fill="none" stroke={k % 2 ? "#65A5FF" : "#2864D9"} strokeWidth={k === 2 ? 3 : 1} initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.2, delay: k * 0.15 }} />)}
      </svg>
      <div className="wrap relative">
        <h2 className="font-display text-[clamp(3rem,9vw,8rem)] font-extrabold leading-[.92] tracking-[-.05em]">
          {contact.headline.map((l, i) => <span key={l} className={`block ${i ? "font-extralight text-ice" : ""}`}>{l}</span>)}
        </h2>
        <MacWindow title="New Message" className="mt-12 max-w-2xl !bg-bg2/90">
          <div className="p-6 sm:p-9">
            <p className="mono">To: {contact.email}{IS_SAMPLE && " (sample)"}</p>
            <p className="mt-5 text-lg text-muted">{contact.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a className="btn btn-primary" href={`mailto:${contact.email}?subject=Hello ${profile.name}`}><Mail size={15} />Send an email</a>
              <button className="btn" onClick={copy}>{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? "Copied" : "Copy email"}</button>
              <a className="btn" href={profile.resume} download><FileDown size={15} />Download resume</a>
            </div>
            <div className="mt-6 flex flex-wrap gap-6 border-t border-line pt-5">
              {socials().map(([n, u]) => <a key={n} href={u} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-blue-hi">{n}<ArrowUpRight size={14} /></a>)}
            </div>
          </div>
        </MacWindow>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line px-5 pb-10 pt-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div><p className="font-display text-3xl font-extrabold">{profile.name}</p><p className="mono mt-1">{profile.role}</p><a className="mt-3 block text-muted hover:text-ink" href={`mailto:${contact.email}`}>{contact.email}</a></div>
        <nav aria-label="Footer" className="flex flex-wrap gap-4 text-sm capitalize text-muted">
          {links.map(l => <button key={l} className="capitalize hover:text-ink" onClick={() => goTo(l)}>{l}</button>)}
          {socials().map(([n, u]) => <a key={n} href={u} target="_blank" rel="noreferrer" className="hover:text-ink">{n}</a>)}
        </nav>
        <div className="flex items-center gap-4"><span className="mono">© {new Date().getFullYear()} {profile.name}</span><button className="btn" onClick={() => goTo("top")}>Top <ArrowUp size={15} /></button></div>
      </div>
    </footer>
  );
}
