import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Award,
  BriefcaseBusiness,
  Code2,
  FileText,
  GraduationCap,
  Heart,
  MapPin,
  Sparkles,
  UserRound,
} from "lucide-react";

import { about, profile, IS_SAMPLE } from "../data/profile";

const tabIcons = {
  introduction: UserRound,
  education: GraduationCap,
  experience: BriefcaseBusiness,
  skills: Code2,
  achievements: Award,
  interests: Heart,
};

export function About() {
  const [activeTab, setActiveTab] = useState(0);

  const activeSection = about.sections[activeTab];

  const ActiveIcon =
    tabIcons[activeSection.id as keyof typeof tabIcons] ?? FileText;

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-[#09051a] pt-0 pb-2 text-white sm:pt-0 sm:pb-0"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-48 top-10 h-[520px] w-[520px] rounded-full bg-violet-700/25 blur-[150px]" />

        <div className="absolute -right-48 top-40 h-[550px] w-[550px] rounded-full bg-purple-700/20 blur-[150px]" />

        <div className="absolute bottom-[-200px] left-[25%] h-[450px] w-[650px] rounded-full bg-indigo-700/20 blur-[160px]" />

        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-[0.11]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(167,139,250,.22) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,.22) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />

        {/* Ambient light */}
        <div className="absolute left-0 top-[30%] h-px w-full bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-violet-400/40 to-transparent" />
      </div>

      <div className="wrap relative">
        {/* TOP HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-8 grid gap-6 md:grid-cols-[1fr_0.65fr] md:items-end md:gap-10 lg:mb-10"
        >
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[3px] w-12 rounded-full bg-gradient-to-r from-fuchsia-400 to-violet-500" />

              <p className="font-mono text-xs uppercase tracking-[0.25em] text-violet-300">
                About me {IS_SAMPLE && "· sample content"}
              </p>
            </div>

            <h2 className="max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {about.heading}
              <br />
              <span className="bg-gradient-to-r from-violet-300 via-fuchsia-400 to-purple-500 bg-clip-text text-transparent">
                {about.headingAccent}
              </span>
            </h2>
          </div>

          <div className="border-l border-violet-400/50 pl-5 md:mb-1 md:pl-8">
            <p className="max-w-md text-sm leading-7 text-violet-100/65 sm:text-base">
              {about.subheading}
            </p>
          </div>
        </motion.div>

        {/* MAIN LAYOUT */}
        <div className="grid items-start gap-9 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12">
          {/* LEFT: ID CARD AND LANYARD */}
          <motion.div
            initial={{ opacity: 0, x: -35, rotate: -3 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[360px] pt-1"
          >
            {/* LANYARD */}
            <div className="relative mx-auto flex h-[125px] w-full justify-center">
              {/* Strap */}
              <div className="absolute left-1/2 top-0 h-[112px] w-[62px] -translate-x-1/2 overflow-hidden rounded-b-xl border-x border-violet-200/30 bg-gradient-to-r from-[#371078] via-[#9c4dff] to-[#45108c] shadow-[0_0_30px_rgba(139,92,246,.35)]">
                {/* Strap highlights */}
                <div className="absolute inset-y-0 left-[7px] w-px bg-white/30" />
                <div className="absolute inset-y-0 right-[7px] w-px bg-black/30" />

                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                <p className="absolute inset-0 flex items-center justify-center font-mono text-[9px] font-bold tracking-[0.22em] text-white/90 [writing-mode:vertical-rl]">
                  {profile.lanyardText}
                </p>
              </div>

              {/* Top strap stitching */}
              <div className="absolute left-1/2 top-2 h-[100px] w-[46px] -translate-x-1/2 rounded-b-lg border-x border-dashed border-white/20" />

              {/* Metal connector */}
              <div className="absolute bottom-[3px] left-1/2 z-10 h-8 w-8 -translate-x-1/2 rounded-b-full border-[4px] border-[#d8c8f4] border-t-0 shadow-[0_3px_10px_rgba(0,0,0,.6)]" />

              {/* Connector inner ring */}
              <div className="absolute bottom-[-3px] left-1/2 z-20 h-4 w-4 -translate-x-1/2 rounded-full border-[3px] border-[#f2eaff] bg-[#7450a7] shadow-[0_0_10px_rgba(255,255,255,.3)]" />

              {/* Metal hook */}
              <div className="absolute bottom-[-16px] left-1/2 z-20 h-8 w-5 -translate-x-1/2 rounded-b-md border-[3px] border-[#c7b6e6] border-t-0 bg-gradient-to-r from-[#77708a] via-[#e8dff8] to-[#77708a] shadow-lg" />
            </div>

            {/* ID CARD */}
            <motion.div
              drag
              dragSnapToOrigin
              whileDrag={{ scale: 1.035, rotate: 2 }}
              whileHover={{ y: -5, rotate: -1 }}
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
              className="relative -mt-1 cursor-grab overflow-hidden rounded-[25px] border border-violet-300/60 bg-gradient-to-br from-[#c084fc] via-[#782be8] to-[#25105c] p-[1.5px] shadow-[0_25px_70px_rgba(91,33,182,.35),0_0_30px_rgba(168,85,247,.18)] active:cursor-grabbing"
            >
              <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#32105f] via-[#241044] to-[#100923] p-5">
                {/* Card background effects */}
                <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-purple-500/25 blur-[70px]" />

                <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-fuchsia-600/20 blur-[75px]" />

                <div className="pointer-events-none absolute right-[-55px] top-[35%] h-44 w-44 rotate-45 border border-violet-400/20 bg-gradient-to-br from-violet-400/10 to-transparent" />

                <div className="relative">
                  {/* NAME HEADER */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-display text-[23px] font-black uppercase leading-[1.08] tracking-tight text-white sm:text-[26px]">
                        {profile.name}
                      </p>

                      <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.2em] text-violet-300">
                        {profile.cardLabel}
                      </p>
                    </div>

                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-violet-300/40 bg-violet-400/15 font-display text-sm font-bold text-violet-200 shadow-[0_0_20px_rgba(168,85,247,.2)]">
                      {profile.initials}
                    </div>
                  </div>

                  {/* PORTRAIT AREA */}
                  <div className="relative mx-auto mt-5 aspect-[1.08/1] w-full overflow-hidden rounded-t-[18px] rounded-b-md border border-violet-300/40 bg-gradient-to-br from-[#7134b5] via-[#391b70] to-[#160c31] shadow-[0_0_35px_rgba(139,92,246,.2)]">
                    {/* Portrait background glow */}
                    <div className="absolute left-1/2 top-[35%] h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-400/30 blur-3xl" />

                    {/* Decorative rings */}
                    <div className="absolute left-1/2 top-[42%] h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-200/20" />
                    <div className="absolute left-1/2 top-[42%] h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-200/15" />

                    {profile.photo ? (
                      <img
                        src={profile.photo}
                        alt={profile.name}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover object-center"
                      />
                    ) : (
                      /* CSS AVATAR FALLBACK */
                      <div className="absolute inset-0 flex items-end justify-center overflow-hidden">
                        {/* Hair behind head */}
                        <div className="absolute bottom-[8%] left-1/2 h-[78%] w-[66%] -translate-x-1/2 rounded-t-[48%] bg-gradient-to-br from-[#171020] via-[#332047] to-[#0c0814] shadow-[0_0_25px_rgba(0,0,0,.4)]" />

                        {/* Neck */}
                        <div className="absolute bottom-[19%] left-1/2 h-[20%] w-[20%] -translate-x-1/2 rounded-b-xl bg-gradient-to-r from-[#a96965] via-[#e7aa91] to-[#9e5b59]" />

                        {/* Face */}
                        <div className="absolute bottom-[30%] left-1/2 h-[43%] w-[39%] -translate-x-1/2 rounded-[46%_46%_43%_43%] bg-gradient-to-br from-[#f2c3a6] via-[#d9987f] to-[#9f5d58] shadow-[inset_-10px_-5px_15px_rgba(80,30,40,.18)]">
                          {/* Hair fringe */}
                          <div className="absolute -left-[5%] -top-[9%] h-[35%] w-[110%] rounded-t-[80%] bg-gradient-to-b from-[#171020] to-[#392044]" />

                          {/* Eyes */}
                          <div className="absolute left-[21%] top-[43%] h-[5px] w-[5px] rounded-full bg-[#24152a]" />
                          <div className="absolute right-[21%] top-[43%] h-[5px] w-[5px] rounded-full bg-[#24152a]" />

                          {/* Glasses */}
                          <div className="absolute left-[9%] top-[38%] h-[17%] w-[35%] rounded-lg border-[2px] border-[#2c1c42]/90" />
                          <div className="absolute right-[9%] top-[38%] h-[17%] w-[35%] rounded-lg border-[2px] border-[#2c1c42]/90" />
                          <div className="absolute left-[43%] top-[44%] h-[2px] w-[14%] bg-[#2c1c42]" />

                          {/* Nose */}
                          <div className="absolute left-1/2 top-[51%] h-[12%] w-[5px] -translate-x-1/2 rounded-full bg-[#ad6b64]/50" />

                          {/* Smile */}
                          <div className="absolute bottom-[19%] left-1/2 h-[6px] w-[17px] -translate-x-1/2 rounded-b-full border-b-2 border-[#8c3c4c]" />
                        </div>

                        {/* Hair side strands */}
                        <div className="absolute bottom-[12%] left-[18%] h-[65%] w-[24%] rotate-[-8deg] rounded-[50%] bg-gradient-to-r from-[#171020] to-[#4b2b5d]" />
                        <div className="absolute bottom-[12%] right-[18%] h-[65%] w-[24%] rotate-[8deg] rounded-[50%] bg-gradient-to-l from-[#171020] to-[#4b2b5d]" />

                        {/* Outfit */}
                        <div className="absolute bottom-[-12%] left-1/2 h-[38%] w-[85%] -translate-x-1/2 rounded-t-[48%] bg-gradient-to-br from-[#17152c] via-[#30214e] to-[#100d1e] shadow-[0_-5px_25px_rgba(0,0,0,.3)]" />

                        {/* Small shine */}
                        <div className="absolute left-[20%] top-[15%] h-12 w-12 rounded-full bg-white/15 blur-2xl" />
                      </div>
                    )}

                    {/* Bottom portrait overlay */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#100923] via-[#100923]/75 to-transparent px-4 pb-3 pt-12">
                      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-violet-200/80">
                        Creative identity
                      </p>
                    </div>

                    {/* Portrait corner decoration */}
                    <Sparkles
                      size={23}
                      className="absolute right-4 top-4 text-violet-200 drop-shadow-[0_0_10px_rgba(216,180,254,.8)]"
                    />
                  </div>

                  {/* ROLE */}
                  <div className="mt-4">
                    <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-white">
                      {profile.role}
                    </p>

                    {profile.location && (
                      <p className="mt-2 flex items-center gap-1.5 font-mono text-[10px] text-violet-200/65">
                        <MapPin size={11} />
                        {profile.location}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: PROFILE WINDOW */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="min-w-0"
          >
            <div className="overflow-hidden rounded-[23px] border border-violet-300/40 bg-[#170c2d]/85 shadow-[0_25px_80px_rgba(0,0,0,.45),0_0_35px_rgba(139,92,246,.13)] backdrop-blur-2xl">
              {/* WINDOW HEADER */}
              <div className="flex items-center justify-between border-b border-violet-300/20 bg-gradient-to-r from-violet-500/10 to-transparent px-5 py-4 sm:px-6">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#f16b91] shadow-[0_0_8px_rgba(241,107,145,.5)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#f4c65e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#42d994]" />
                </div>

                <p className="font-mono text-[10px] tracking-wide text-violet-200/65">
                  ~/portfolio/about
                </p>

                <span className="font-mono text-[10px] text-violet-300/70">
                  <span className="mr-2">↗</span>0{activeTab + 1}/
                  {about.sections.length}
                </span>
              </div>

              {/* WINDOW BODY */}
              <div className="grid md:grid-cols-[205px_minmax(0,1fr)]">
                {/* SIDEBAR */}
                <nav
                  aria-label="About section navigation"
                  className="border-b border-violet-300/15 bg-black/15 p-3 md:border-b-0 md:border-r"
                >
                  <p className="mb-3 px-3 pt-2 font-mono text-[9px] uppercase tracking-[0.2em] text-violet-300/45">
                    Profile directory
                  </p>

                  <div className="flex gap-1 overflow-x-auto md:block md:space-y-1">
                    {about.sections.map((section, index) => {
                      const Icon =
                        tabIcons[section.id as keyof typeof tabIcons] ??
                        FileText;

                      const selected = activeTab === index;

                      return (
                        <button
                          key={section.id}
                          onClick={() => setActiveTab(index)}
                          aria-pressed={selected}
                          className={`group flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-left transition-all duration-300 md:w-full ${
                            selected
                              ? "border border-violet-300/40 bg-gradient-to-r from-violet-600 to-purple-700 text-white shadow-[0_7px_25px_rgba(139,92,246,.28)]"
                              : "border border-transparent text-violet-100/55 hover:border-violet-300/15 hover:bg-violet-400/[0.08] hover:text-white"
                          }`}
                        >
                          <Icon
                            size={17}
                            className={
                              selected
                                ? "shrink-0 text-white"
                                : "shrink-0 text-violet-300"
                            }
                          />

                          <span className="whitespace-nowrap font-mono text-[10px] sm:text-[11px]">
                            {section.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </nav>

                {/* TAB CONTENT */}
                <div className="relative min-h-[420px] overflow-hidden p-6 sm:p-8 lg:p-9">
                  {/* Decorative glow */}
                  <div className="pointer-events-none absolute -right-24 -top-20 h-64 w-64 rounded-full bg-purple-600/15 blur-[90px]" />

                  <div className="pointer-events-none absolute bottom-0 right-0 h-48 w-48 rounded-full bg-violet-600/10 blur-[80px]" />

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSection.id}
                      initial={{ opacity: 0, y: 15, filter: "blur(7px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -8, filter: "blur(5px)" }}
                      transition={{ duration: 0.35 }}
                      className="relative"
                    >
                      {/* TAB HEADING */}
                      <div className="mb-6 flex items-center gap-3">
                        <div className="grid h-11 w-11 place-items-center rounded-xl border border-violet-300/25 bg-violet-500/15 text-violet-200 shadow-[0_0_20px_rgba(139,92,246,.12)]">
                          <ActiveIcon size={20} />
                        </div>

                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-400">
                            {String(activeTab + 1).padStart(2, "0")} /{" "}
                            {activeSection.eyebrow}
                          </p>

                          <h3 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                            {activeSection.title}
                          </h3>
                        </div>
                      </div>

                      {/* DESCRIPTION */}
                      <p className="max-w-2xl text-sm leading-8 text-violet-100/70 sm:text-[15px]">
                        {activeSection.text}
                      </p>

                      {/* INFORMATION CARDS */}
                      {activeSection.items &&
                        activeSection.items.length > 0 && (
                          <div className="mt-7 grid gap-3 sm:grid-cols-2">
                            {activeSection.items.map((item, index) => (
                              <div
                                key={`${activeSection.id}-${index}`}
                                className="group rounded-xl border border-violet-300/20 bg-gradient-to-br from-violet-500/[0.10] to-purple-500/[0.03] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-violet-300/45 hover:bg-violet-500/[0.12]"
                              >
                                <div className="mb-3 flex items-center justify-between">
                                  <span className="h-1.5 w-7 rounded-full bg-gradient-to-r from-fuchsia-400 to-violet-500" />

                                  {item.meta && (
                                    <span className="font-mono text-[9px] text-violet-300/65">
                                      {item.meta}
                                    </span>
                                  )}
                                </div>

                                <h4 className="text-sm font-semibold text-white">
                                  {item.title}
                                </h4>

                                {item.subtitle && (
                                  <p className="mt-2 text-xs leading-6 text-violet-100/55">
                                    {item.subtitle}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                      {/* TAB FOOTER */}
                      <div className="mt-9 flex items-center gap-3 border-t border-violet-300/15 pt-5">
                        <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400 shadow-[0_0_8px_rgba(232,121,249,.7)]" />

                        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-violet-200/45">
                          {activeSection.footer}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* WINDOW FOOTER */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-violet-300/20 bg-black/20 px-5 py-3 sm:px-6">
                <p className="font-mono text-[9px] tracking-[0.16em] text-violet-200/40">
                  PERSONAL PROFILE / PORTFOLIO
                </p>

                <p className="font-mono text-[9px] tracking-[0.16em] text-violet-300/70">
                  PIXELS · IDEAS · IMPACT
                </p>
              </div>
            </div>

            {/* BOTTOM INFORMATION CHIPS */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {profile.availability && (
                <div className="flex items-center gap-3 rounded-xl border border-violet-300/20 bg-violet-500/[0.07] px-4 py-3">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,.6)]" />

                  <span className="text-xs text-violet-100/75">
                    {profile.availability}
                  </span>
                </div>
              )}

              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="flex min-w-0 items-center gap-3 rounded-xl border border-violet-300/20 bg-violet-500/[0.07] px-4 py-3 text-xs text-violet-100/75 transition-all hover:border-violet-300/50 hover:bg-violet-500/[0.12] hover:text-white"
                >
                  <span className="text-violet-300">@</span>

                  <span className="truncate">{profile.email}</span>
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
