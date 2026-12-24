import { useRef } from 'react'
import { gsap, useGSAP } from '../../animations/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Product-style preview: a browser frame holding either the supplied screenshot or a designed wireframe.
 * On scroll the frame is revealed with a clip-path "mask" wipe (GSAP). Hover adds subtle 3D tilt (CSS only).
 */
export function ProjectPreview({ name, image, variant }: { name: string; image?: string; variant: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useGSAP(() => {
    if (reduced || !ref.current) return
    gsap.from(ref.current, { clipPath: 'inset(0 0 100% 0 round 16px)', duration: 1.2, ease: 'power4.inOut', scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } })
  }, { scope: ref, dependencies: [reduced] })

  return (
    <div className="pv" ref={ref}>
      <div className="pv__frame">
        <div className="pv__bar" aria-hidden><i /><i /><i /><span className="mono">{name.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24)}.app</span></div>
        <div className="pv__screen">
          {image ? <img src={image} alt={`${name} screenshot`} loading="lazy" width={1200} height={750} />
            : <div className={`pv__wire pv__wire--${variant}`} role="img" aria-label="Placeholder preview — add a screenshot in projects.ts"><b /><b /><b /><b /><b /><em className="mono">[ADD SCREENSHOT]</em></div>}
        </div>
        <div className="pv__sheen" aria-hidden />
      </div>
    </div>
  )
}
