import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Volume2,
  VolumeX,
  Menu,
  X,
  FileDown,
  ArrowUpRight,
} from "lucide-react";

import { profile } from "../data/profile";
import { blip, goTo, setSound } from "../hooks";

import "./nav.css";

export const links = ["about", "work", "process", "playground", "contact"];

export function Nav() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [sound, setSoundEnabled] = useState(false);

  // Highlight the currently visible section
  useEffect(() => {
    const sections = document.querySelectorAll("main > section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-45% 0px -50% 0px",
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Close mobile menu and lock scrolling
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  // Section navigation
  const navigateToSection = (id: string) => {
    blip(440);
    setOpen(false);
    goTo(id);
  };

  // Sound toggle
  const toggleSound = () => {
    const nextState = !sound;

    setSoundEnabled(nextState);
    setSound(nextState);
    blip(660, 0.12);
  };

  return (
    <header className="landing-nav">
      {/* MAIN GLASS NAVBAR */}
      <nav className="landing-nav__glass" aria-label="Main navigation">
        {/* LOGO */}
        <button
          className="landing-nav__brand"
          onClick={() => navigateToSection("top")}
          aria-label="Back to top"
        >
          <span className="landing-nav__brand-orbit" />
          <span className="landing-nav__brand-text">{profile.initials}</span>
        </button>

        {/* DESKTOP NAVIGATION */}
        <ul className="landing-nav__links">
          {links.map((link) => (
            <li key={link}>
              <button
                onClick={() => navigateToSection(link)}
                aria-current={active === link ? "location" : undefined}
                className={`landing-nav__link ${
                  active === link ? "is-active" : ""
                }`}
              >
                {active === link && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="landing-nav__active-pill"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                  />
                )}

                <span className="landing-nav__link-label">{link}</span>
              </button>
            </li>
          ))}
        </ul>

        {/* ACTIONS */}
        <div className="landing-nav__actions">
          {/* SOUND */}
          <button
            className={`landing-nav__sound ${sound ? "is-enabled" : ""}`}
            onClick={toggleSound}
            aria-label="Sound effects"
            aria-pressed={sound}
            title="Toggle sound"
          >
            {sound ? (
              <Volume2 size={19} strokeWidth={1.8} />
            ) : (
              <VolumeX size={19} strokeWidth={1.8} />
            )}
          </button>

          {/* RESUME */}
          <a href={profile.resume} download className="landing-nav__resume">
            <FileDown size={17} strokeWidth={1.8} />
            <span>Resume</span>
            <ArrowUpRight size={14} className="landing-nav__resume-arrow" />
          </a>

          {/* MOBILE MENU TOGGLE */}
          <button
            className="landing-nav__mobile-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="landing-mobile-menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "close" : "menu"}
                initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                transition={{ duration: 0.2 }}
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="landing-nav__backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            <motion.div
              id="landing-mobile-menu"
              className="landing-nav__mobile-menu"
              initial={{
                opacity: 0,
                y: -12,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -12,
                scale: 0.96,
              }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="landing-nav__mobile-heading">
                <span>NAVIGATION / EXPLORE</span>
                <span className="landing-nav__mobile-line" />
              </div>

              <ul className="landing-nav__mobile-links">
                {links.map((link, index) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: index * 0.06,
                      duration: 0.35,
                    }}
                  >
                    <button
                      onClick={() => navigateToSection(link)}
                      className={`landing-nav__mobile-link ${
                        active === link ? "is-active" : ""
                      }`}
                    >
                      <span className="landing-nav__mobile-number">
                        0{index + 1}
                      </span>

                      <span>{link}</span>

                      <ArrowUpRight
                        size={19}
                        className="landing-nav__mobile-arrow"
                      />
                    </button>
                  </motion.li>
                ))}
              </ul>

              <div className="landing-nav__mobile-footer">
                <span className="landing-nav__availability">
                  <span />
                  Available for opportunities
                </span>

                <a
                  href={profile.resume}
                  download
                  className="landing-nav__mobile-resume"
                >
                  <FileDown size={17} />
                  Download Resume
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
