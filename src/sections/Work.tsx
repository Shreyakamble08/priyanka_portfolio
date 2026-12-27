import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";

import { projects, type Project } from "../data/projects";
import { IS_SAMPLE } from "../data/profile";
import { Screen } from "../components/Screen";
import { MacWindow } from "../components/MacWindow";
import { blip } from "../hooks";
import { Button } from "../components/ui/Button";
/* ============================================================
   FLAT FRONT-FACING PROJECT CARD
   ============================================================ */

function ProjectCard({
  project,
  index,
  onOpen,
  onHover,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
  onHover: (active: boolean) => void;
}) {
  return (
    <motion.article
      className="work-gallery-card"
      data-index={index}
      onHoverStart={() => onHover(true)}
      onHoverEnd={() => onHover(false)}
      onFocus={() => onHover(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          onHover(false);
        }
      }}
    >
      <div className="work-card-glow" />

      <div className="work-card-inner">
        <div className="work-card-top">
          <span className="work-card-number">
            PROJECT / {String(index + 1).padStart(2, "0")}
          </span>

          <span className="work-card-indicator">
            <span />
            FEATURED
          </span>
        </div>

        <button
          type="button"
          onClick={onOpen}
          className="work-preview-button"
          aria-label={`Open ${project.title} case study`}
        >
          <div className="work-preview-frame">
            <div className="work-preview-screen">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <Screen project={project} />
              )}
            </div>

            <div className="work-preview-overlay">
              <span className="work-preview-icon">
                <Maximize2 size={17} />
              </span>
              <span>Explore project</span>
            </div>
          </div>
        </button>

        <div className="work-card-info">
          <div className="work-card-text">
            <p className="work-card-category">
              {project.category}
              {IS_SAMPLE && " · SAMPLE"}
            </p>

            <h3>{project.title}</h3>

            <p className="work-card-description">{project.overview}</p>
          </div>

          <button type="button" className="work-view-button" onClick={onOpen}>
            <span>View Case Study</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

/* ============================================================
   CASE STUDY OVERLAY
   ============================================================ */

function CaseStudy({
  project,
  close,
}: {
  project: Project;
  close: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(close);
  closeRef.current = close;

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement;
    const root = document.getElementById("page");
    const lenis = (window as any).__lenis;

    lenis?.stop();
    document.body.style.overflow = "hidden";

    if (root) root.inert = true;

    dialogRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeRef.current();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);

      if (root) root.inert = false;

      document.body.style.overflow = "";
      lenis?.start();

      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  const previews =
    project.images && project.images.filter(Boolean).length === 3
      ? project.images
      : [project.image || "", project.image || "", project.image || ""];

  const renderPreview = (idx: number) => {
    const src = previews[idx];

    if (src) {
      return (
        <img
          src={src}
          alt={`${project.title} preview ${idx + 1}`}
          className="h-full w-full object-cover"
        />
      );
    }

    return <Screen project={project} />;
  };

  return (
    <motion.div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="work-case-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.985 }}
        transition={{
          duration: 0.35,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="work-case-content"
      >
        {/* Sticky header */}
        <div className="work-case-header">
          <div>
            <span className="work-case-label">PROJECT CASE STUDY</span>

            <p>{project.title}</p>
          </div>

          <button
            type="button"
            onClick={close}
            className="work-case-close"
            aria-label="Close case study"
          >
            <X size={18} />
          </button>
        </div>

        {/* Internal scroll container */}
        <div className="work-case-window" data-lenis-prevent>
          <MacWindow
            title={`${project.title}.case`}
            onClose={close}
            className="!bg-[#100a20]"
          >
            {/* Three-image project gallery */}
            <div className="work-case-gallery">
              <div className="work-case-gallery-item work-case-gallery-item-1">
                {renderPreview(0)}
              </div>

              <div className="work-case-gallery-item work-case-gallery-item-2">
                {renderPreview(1)}
              </div>

              <div className="work-case-gallery-item work-case-gallery-item-3">
                {renderPreview(2)}
              </div>
            </div>

            <div className="work-case-details">
              {/* Two-column intro */}
              <div className="work-case-intro">
                <div>
                  <span className="work-case-label">
                    {project.category}
                    {IS_SAMPLE && " · SAMPLE PROJECT"}
                  </span>

                  <h2>{project.title}</h2>
                </div>

                <p>{project.overview}</p>
              </div>

              {/* Three-column metadata */}
              <div className="work-case-meta">
                <div>
                  <span>ROLE</span>
                  <p>{project.role}</p>
                </div>

                <div>
                  <span>CONTRIBUTION</span>
                  <p>{project.contribution}</p>
                </div>

                <div>
                  <span>TOOLS</span>
                  <p>{project.tools.join(" · ")}</p>
                </div>
              </div>

              {/* Study blocks */}
              <div className="work-study-list">
                {project.study.map((section, index) => (
                  <motion.div
                    key={section.heading}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.03 }}
                    className="work-study-item"
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>

                    <div>
                      <h3>{section.heading}</h3>
                      <p>{section.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Actions */}
              <div className="work-case-actions">
                {project.link && (
                  <a
                    className="work-case-primary"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Full Project
                    <ArrowUpRight size={15} />
                  </a>
                )}

                <button
                  type="button"
                  className="work-case-secondary"
                  onClick={close}
                >
                  Back to Projects
                </button>
              </div>
            </div>
          </MacWindow>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ============================================================
   MAIN WORK SECTION
   ============================================================ */

export function Work({
  setOpen,
}: {
  open: Project | null;
  setOpen: (project: Project | null) => void;
}) {
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  const handleOpen = (project: Project) => {
    blip(700, 0.1);
    setOpen(project);
  };

  return (
    <section id="work" className="work-gallery-section">
      {/* Background */}
      <div className="work-gallery-bg" aria-hidden="true">
        <div className="work-orb work-orb-one" />
        <div className="work-orb work-orb-two" />
        <div className="work-grid-texture" />
      </div>

      {/* Two-column heading layout */}
      <div className="work-gallery-heading">
        <div className="work-heading-layout">
          {/* LEFT — 3D orbiting image */}
          <motion.div
            className="work-heading-visual"
            initial={{ opacity: 0, scale: 0.85, x: -30 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="work-visual-glow" />

            <div className="work-visual-ring work-visual-ring-one" />
            <div className="work-visual-ring work-visual-ring-two" />

            <img
              src="/workheading.png"
              alt="Purple abstract 3D sculpture"
              className="work-heading-image"
            />
          </motion.div>

          {/* RIGHT — Static heading and content */}
          <div className="work-heading-content">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="work-eyebrow"
            >
              <span />
              BEHIND THE DESIGNS
              <span />
            </motion.span>

            <motion.h2
              className="work-typing-title"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              Curious what else
              <br />
              I&apos;ve <span>created?</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.65 }}
            >
              A collection of digital experiences, creative concepts and
              products shaped through thoughtful design.
            </motion.p>
            
            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="
                  group relative mt-3 inline-flex items-center gap-3
                  overflow-hidden rounded-full
                  border border-purple-300/20
                  bg-gradient-to-br from-[#32165c]/80 via-[#1d1038]/90 to-[#10091f]/95
                  px-4 py-2.5
                  text-sm font-medium tracking-wide text-purple-100
                  shadow-[0_8px_30px_rgba(112,55,190,0.18),inset_0_1px_0_rgba(255,255,255,0.12)]
                  backdrop-blur-xl
                  transition-all duration-300 ease-out
                  hover:-translate-y-1
                  hover:border-purple-300/40
                  hover:shadow-[0_12px_35px_rgba(139,75,220,0.3),inset_0_1px_0_rgba(255,255,255,0.18)]
                  active:translate-y-0
                "
            >
              {/* Glass shine */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent transition-transform duration-700 group-hover:translate-x-full" />

              <span className="relative z-10">Let&apos;s Connect</span>

              <ArrowRight
                size={16}
                className="relative z-10 text-purple-300 transition-transform duration-300 group-hover:translate-x-1"
              />
            </motion.a>
          </div>
        </div>
      </div>

      {/* Existing continuous project gallery */}
      <div
        className={`work-gallery-viewport ${paused ? "is-paused" : ""}`}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className={`work-gallery-track ${
            reduceMotion ? "work-track-static" : ""
          }`}
          style={{
            animationPlayState: paused || reduceMotion ? "paused" : "running",
          }}
        >
          {[0, 1].map((copy) => (
            <div
              className="work-gallery-group"
              key={copy}
              aria-hidden={copy === 1}
            >
              {projects.slice(0, 4).map((project, index) => (
                <ProjectCard
                  key={`${project.id}-${copy}`}
                  project={project}
                  index={index}
                  onOpen={() => handleOpen(project)}
                  onHover={setPaused}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CASE LAYER
   ============================================================ */

export function CaseLayer({
  open,
  close,
}: {
  open: Project | null;
  close: () => void;
}) {
  return (
    <AnimatePresence>
      {open && <CaseStudy key={open.id} project={open} close={close} />}
    </AnimatePresence>
  );
}
