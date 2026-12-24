import { useEffect, useState } from 'react'

/** Decides whether the 3D hero should load: needs WebGL, a wide screen, and no reduced-motion preference. */
export function useCanRender3D() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    const check = () => {
      let webgl = false
      try {
        const c = document.createElement('canvas')
        webgl = !!(c.getContext('webgl2') || c.getContext('webgl'))
      } catch { webgl = false }
      const wide = window.matchMedia('(min-width: 900px)').matches
      const calm = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      setOk(webgl && wide && calm)
    }
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])
  return ok
}
