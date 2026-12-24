
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { navLinks, site } from '../../data/site'
import './navbar.css'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'nav--glass nav--scrolled' : ''}`}>

      <div className="nav__shell">
        <div className="nav__inner">

          {/* BRAND */}
          <Link to="/" className="nav__logo" aria-label={`${site.name} home`}>
            <span className="nav__mark">
              <span>{site.monogram}</span>
            </span>

            <span className="nav__name">{site.name}</span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="nav__links" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `nav__link ${isActive ? 'is-active' : ''}`
                }
              >
                <span className="nav__link-text">{link.label}</span>
                <span className="nav__link-indicator" />
              </NavLink>
            ))}
          </nav>

          {/* CTA */}
          <Link to="/contact" className="nav__cta">
            <span>Let's Talk</span>
            <span className="nav__cta-icon">
              <ArrowUpRight size={15} />
            </span>
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            className={`nav__burger ${open ? 'is-open' : ''}`}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={21} />
          </button>

        </div>
      </div>

      {/* MOBILE OVERLAY */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, clipPath: 'circle(0% at 95% 5%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 95% 5%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 95% 5%)' }}
            transition={{
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1]
            }}
          >
            <div className="menu__top">
              <Link to="/" className="nav__logo">
                <span className="nav__mark">
                  <span>{site.monogram}</span>
                </span>
                <span className="nav__name">{site.name}</span>
              </Link>

              <button
                ref={closeRef}
                className="menu__close"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <X size={22} />
              </button>
            </div>

            <div className="menu__content">
              <span className="menu__eyebrow mono">
                NAVIGATION / EXPLORE
              </span>

              <ul className="menu__list">
                {[...navLinks, { label: 'Innovation Lab', to: '/lab' }].map(
                  (link, index) => (
                    <motion.li
                      key={link.to}
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        delay: 0.15 + index * 0.07,
                        duration: 0.45,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                    >
                      <NavLink
                        to={link.to}
                        end={link.to === '/'}
                        className={({ isActive }) =>
                          `menu__link ${isActive ? 'is-active' : ''}`
                        }
                      >
                        <span className="menu__number mono">
                          0{index + 1}
                        </span>

                        <span>{link.label}</span>

                        <ArrowUpRight className="menu__arrow" size={21} />
                      </NavLink>
                    </motion.li>
                  )
                )}
              </ul>
            </div>

            <div className="menu__bottom">
              <span className="menu__status">
                <span className="menu__status-dot" />
                Available for opportunities
              </span>

              <a className="menu__mail mono" href={`mailto:${site.email}`}>
                {site.email}
                <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  )
}
