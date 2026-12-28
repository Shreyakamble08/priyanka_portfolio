import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  Copy,
  Check,
  FileDown,
  Mail,
  Palette,
  MessageCircle,
} from "lucide-react";
import { contact, profile, IS_SAMPLE } from "../data/profile";
import { links } from "../components/Nav";
import { blip, goTo } from "../hooks";

const socials = () =>
  [
    ["LinkedIn", contact.linkedin],
    ["Behance", contact.behance],
    ["Dribbble", contact.dribbble],
  ].filter((s) => s[1]) as [string, string][];

/* Brand icons */
function LinkedInIcon({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function DribbbleIcon({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
    </svg>
  );
}

export function Contact() {
  const [copied, set] = useState(false);

  // Replace with the actual WhatsApp number including country code.
  const whatsappNumber = "91XXXXXXXXXX";

  const copy = () =>
    navigator.clipboard
      ?.writeText(contact.email)
      .then(() => {
        set(true);
        blip(900);
        setTimeout(() => set(false), 1800);
      })
      .catch(() => {});

  const tiles: Array<{
    key: string;
    label: string;
    title: string;
    value: string;
    href: string;
    bg: string;
    face: string;
    glow: string;
    icon: ReactNode;
    isCopy?: boolean;
    download?: boolean;
  }> = [
    {
      key: "M",
      label: "Email",
      title: "Roles, projects, or just hi.",
      value: contact.email,
      href: `mailto:${contact.email}?subject=Hello ${profile.name}`,
      bg: "linear-gradient(160deg, #c084fc 0%, #8b5cf6 48%, #5b21b6 100%)",
      face: "linear-gradient(180deg, #a855f7 0%, #6d28d9 100%)",
      glow: "rgba(168,85,247,0.55)",
      icon: <Mail size={32} strokeWidth={2.2} />,
      isCopy: true,
    },
    {
      key: "L",
      label: "LinkedIn",
      title: "Where I build in public.",
      value: "@priyankayadav",
      href: contact.linkedin,
      bg: "linear-gradient(160deg, #60a5fa 0%, #3b82f6 48%, #1d4ed8 100%)",
      face: "linear-gradient(180deg, #3b82f6 0%, #1e40af 100%)",
      glow: "rgba(96,165,250,0.5)",
      icon: <LinkedInIcon size={32} />,
    },
    {
      key: "B",
      label: "Behance",
      title: "The work, and what I learned.",
      value: "behance.net/priyanka",
      href: contact.behance,
      bg: "linear-gradient(160deg, #f0abfc 0%, #d946ef 48%, #a21caf 100%)",
      face: "linear-gradient(180deg, #d946ef 0%, #86198f 100%)",
      glow: "rgba(217,70,239,0.5)",
      icon: <Palette size={32} strokeWidth={2.2} />,
    },
    {
      key: "D",
      label: "Dribbble",
      title: "Visual experiments & shots.",
      value: "dribbble.com/priyanka",
      href: contact.dribbble || "#",
      bg: "linear-gradient(160deg, #fda4af 0%, #fb7185 48%, #be123c 100%)",
      face: "linear-gradient(180deg, #fb7185 0%, #9f1239 100%)",
      glow: "rgba(251,113,133,0.5)",
      icon: <DribbbleIcon size={32} />,
    },
    {
      key: "R",
      label: "Resume",
      title: "My resume, one click away.",
      value: "PDF · 1 page",
      href: profile.resume,
      bg: "linear-gradient(160deg, #fde68a 0%, #f59e0b 48%, #b45309 100%)",
      face: "linear-gradient(180deg, #f59e0b 0%, #92400e 100%)",
      glow: "rgba(245,158,11,0.5)",
      icon: <FileDown size={32} strokeWidth={2.2} />,
      download: true,
    },
  ].filter((t) => t.key !== "D" || Boolean(contact.dribbble));

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[#070313] pt-10 pb-0 md:pt-14 md:pb-0"
    >
      {/* Dark purple atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 25%, rgba(139,92,246,0.24), transparent 55%), radial-gradient(ellipse at 12% 78%, rgba(91,33,182,0.22), transparent 50%), radial-gradient(ellipse at 88% 72%, rgba(124,58,237,0.2), transparent 50%), linear-gradient(180deg, #080315 0%, #0b0520 55%, #05020e 100%)",
        }}
      />

      {/* Subtle texture grid */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(196,181,253,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(196,181,253,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse at 50% 40%, black 25%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 50% 40%, black 25%, transparent 80%)",
        }}
      />

      {/* Existing ribbon lines animation */}
      <svg
        viewBox="0 0 1200 600"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden
      >
        {[0, 1, 2, 3, 4].map((k) => (
          <motion.path
            key={k}
            d={`M-50 ${420 + k * 18} C 250 ${80 + k * 30}, 480 ${640 - k * 20}, 700 ${300 + k * 14} S 1050 ${60 + k * 36}, 1260 ${220 + k * 20}`}
            fill="none"
            stroke={k % 2 ? "#c4b5fd" : "#7c3aed"}
            strokeOpacity={k === 2 ? 0.65 : 0.35}
            strokeWidth={k === 2 ? 3 : 1.2}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.2, delay: k * 0.15 }}
          />
        ))}
      </svg>

      {/* Content layer stays above ribbon animation */}
      <div className="wrap relative z-10">
        {/* Heading */}
        <div className="relative z-10 mx-auto -mt-25 max-w-4xl text-center">
          <p className="mono mb-2 inline-flex items-center gap-2 text-[#c4b5fd]">
            <Mail size={13} />
            Contact
          </p>

          <h2 className="font-display text-[clamp(2.3rem,5.8vw,4.6rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-white">
            {contact.headline.map((l, i) => (
              <span
                key={l}
                className={`block ${
                  i
                    ? "bg-gradient-to-r from-[#e9d5ff] via-[#c4b5fd] to-[#a855f7] bg-clip-text font-extralight text-transparent"
                    : ""
                }`}
              >
                {l}
              </span>
            ))}
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#c4b5fd]/80 sm:text-base">
            {contact.intro}
          </p>
        </div>

        {/* Logo tiles inside transparent white glass strip */}
        <div className="relative z-10 mx-auto mt-7 max-w-6xl">
          <div className="rounded-[30px] border border-white/[0.20] bg-white/[0.055] px-4 py-7 shadow-[0_20px_70px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-2xl sm:px-7 sm:py-9">
            <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 lg:grid-cols-5">
              {tiles.map((t, idx) => (
                <motion.div
                  key={t.key}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.07, duration: 0.45 }}
                  className="group flex flex-col items-center text-center"
                >
                  {t.isCopy ? (
                    <button
                      type="button"
                      onClick={copy}
                      aria-label={`Copy ${contact.email}`}
                      className="relative block cursor-pointer transition-transform duration-300 group-hover:-translate-y-2"
                    >
                      <TileVisual tile={t} copied={copied} />
                    </button>
                  ) : (
                    <a
                      href={t.href}
                      target={t.download ? undefined : "_blank"}
                      rel={t.download ? undefined : "noreferrer"}
                      download={t.download}
                      aria-label={`${t.label} — ${t.title}`}
                      className="relative block transition-transform duration-300 group-hover:-translate-y-2"
                    >
                      <TileVisual tile={t} />
                    </a>
                  )}

                  <div className="mt-4 px-1">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#a855f7]">
                      {t.label}
                    </p>

                    <p className="mt-1 text-xs leading-snug text-[#e9d5ff]/90 sm:text-sm">
                      {t.title}
                    </p>

                    <p className="mt-1 break-words font-mono text-[10px] text-[#c4b5fd]/65">
                      {t.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Direct action bar */}
        <div className="relative z-10 mx-auto mt-8 flex max-w-4xl flex-col items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.055] px-5 py-4 shadow-[0_15px_50px_rgba(0,0,0,0.3)] backdrop-blur-2xl sm:flex-row">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#c4b5fd]/30 bg-[#7c3aed]/20 text-[#e9d5ff]">
              <Mail size={15} />
            </span>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#c4b5fd]/65">
                Direct email
              </div>

              <a
                href={`mailto:${contact.email}`}
                className="text-sm font-semibold text-white transition hover:text-[#c4b5fd]"
              >
                {contact.email}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              className="btn btn-primary"
              href={`mailto:${contact.email}?subject=Hello ${profile.name}`}
            >
              <Mail size={14} />
              Send Email
            </a>

            <button className="btn" onClick={copy}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copied" : "Copy Email"}
            </button>

            <a
              className="btn"
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={14} />
              WhatsApp
            </a>

            <a className="btn" href={profile.resume} download>
              <FileDown size={14} />
              Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Tile visual - original styling preserved */
function TileVisual({
  tile,
  copied,
}: {
  tile: {
    key: string;
    label: string;
    title: string;
    value: string;
    bg: string;
    face: string;
    glow: string;
    icon: ReactNode;
    isCopy?: boolean;
  };
  copied?: boolean;
}) {
  return (
    <div
      className="relative h-[108px] w-[108px] rounded-[26px] p-[7px] transition-all duration-300 sm:h-[118px] sm:w-[118px]"
      style={{
        background:
          "linear-gradient(160deg, #2a1559 0%, #12082a 52%, #080317 100%)",
        border: "1px solid rgba(196,181,253,0.28)",
        boxShadow:
          "0 16px 30px -10px rgba(0,0,0,0.85), 0 0 0 1px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.18), inset 0 -3px 6px rgba(0,0,0,0.7)",
      }}
    >
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[20px] transition-all duration-300 group-hover:brightness-110"
        style={{
          background: tile.bg,
          boxShadow:
            "inset 0 2px 2px rgba(255,255,255,0.45), inset 0 -5px 8px rgba(0,0,0,0.45), 0 6px 0 rgba(0,0,0,0.35), 0 0 24px " +
            tile.glow,
        }}
      >
        <span
          className="pointer-events-none absolute inset-x-2 top-1 h-[38%] rounded-t-[16px] opacity-40"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.85), transparent)",
          }}
        />

        <span
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[35%]"
          style={{
            background:
              "linear-gradient(180deg, transparent, rgba(0,0,0,0.35))",
          }}
        />

        <span className="absolute left-2.5 top-2 font-mono text-[10px] font-bold text-white/75">
          {tile.key}
        </span>

        <span className="relative z-10 text-white drop-shadow-[0_3px_6px_rgba(0,0,0,0.45)]">
          {copied && tile.isCopy ? (
            <Check size={32} strokeWidth={2.4} />
          ) : (
            tile.icon
          )}
        </span>
      </div>
    </div>
  );
}

/* Footer */
export function Footer() {
  return (
    <footer className="relative border-t border-[#c4b5fd]/15 bg-[#05020d] px-5 pb-10 pt-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-3xl font-extrabold text-white">
            {profile.name}
          </p>

          <p className="mono mt-1 text-[#c4b5fd]/70">{profile.role}</p>

          <a
            className="mt-3 block text-sm text-[#c4b5fd]/75 transition hover:text-white"
            href={`mailto:${contact.email}`}
          >
            {contact.email}
          </a>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-4 text-sm capitalize text-[#c4b5fd]/70"
        >
          {links.map((l) => (
            <button
              key={l}
              className="capitalize transition hover:text-white"
              onClick={() => goTo(l)}
            >
              {l}
            </button>
          ))}

          {socials().map(([n, u]) => (
            <a
              key={n}
              href={u}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-white"
            >
              {n}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <span className="mono text-[#c4b5fd]/55">
            © {new Date().getFullYear()} {profile.name}
          </span>

          <button className="btn" onClick={() => goTo("top")}>
            Top <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
