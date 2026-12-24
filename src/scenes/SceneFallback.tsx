import './scene.css'

/**
 * Pure SVG/CSS version of the hero object. Used on phones, tablets-in-portrait, reduced motion,
 * no-WebGL browsers, and while the 3D chunk is loading (so there's no layout shift).
 */
export function SceneFallback() {
  return (
    <div className="fallback" aria-hidden>
      <svg viewBox="0 0 400 400">
        <defs>
          <radialGradient id="fbCore" cx="40%" cy="35%"><stop offset="0" stopColor="#D8E7FF" /><stop offset="0.5" stopColor="#5685FF" /><stop offset="1" stopColor="#0B1930" /></radialGradient>
        </defs>
        <g className="fb-spin-a"><ellipse cx="200" cy="200" rx="170" ry="170" fill="none" stroke="#D8E7FF" strokeWidth="1" opacity=".8" /></g>
        <g className="fb-spin-b"><ellipse cx="200" cy="200" rx="150" ry="55" fill="none" stroke="#3B82F6" strokeWidth="1.6" /></g>
        <g className="fb-spin-c"><ellipse cx="200" cy="200" rx="55" ry="150" fill="none" stroke="#A9C9FF" strokeWidth="1" opacity=".7" /></g>
        <polygon points="200,100 285,150 285,250 200,300 115,250 115,150" fill="url(#fbCore)" opacity=".95" stroke="#A9C9FF" strokeWidth="1" />
        <polygon points="200,100 285,150 200,200 115,150" fill="rgba(216,231,255,0.25)" />
        <polyline points="200,200 200,300 285,250" fill="none" stroke="rgba(216,231,255,0.35)" />
        <polyline points="200,200 115,250" fill="none" stroke="rgba(216,231,255,0.35)" />
      </svg>
    </div>
  )
}
