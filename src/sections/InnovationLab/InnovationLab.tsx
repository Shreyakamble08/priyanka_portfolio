import { Reveal } from '../../components/motion/Reveal'
import { SectionLabel } from '../../components/ui/SectionLabel'
import { Button } from '../../components/ui/Button'
import { labNotes } from '../../data/lab'
import './InnovationLab.css'

/** Blueprint-style mechanical drawing (pure SVG, gears rotate with CSS) + experimental notes. */
function Blueprint() {
  return (
    <svg className="bp" viewBox="0 0 400 320" role="img" aria-label="Abstract blueprint of interlocking gears">
      <defs><pattern id="bpGrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="rgba(151,190,245,0.12)" strokeWidth="0.6" /></pattern></defs>
      <rect width="400" height="320" fill="url(#bpGrid)" />
      {/* big gear */}
      <g className="bp-gear bp-gear--a" transform="translate(150 160)">
        <circle r="78" fill="none" stroke="#A9C9FF" strokeWidth="1.2" />
        <circle r="60" fill="none" stroke="#5685FF" strokeWidth="1" strokeDasharray="4 4" />
        <circle r="14" fill="none" stroke="#D8E7FF" />
        {Array.from({ length: 16 }).map((_, i) => <rect key={i} x="-5" y="-92" width="10" height="16" fill="none" stroke="#A9C9FF" strokeWidth="1" transform={`rotate(${i * 22.5})`} />)}
        <line x1="-78" y1="0" x2="78" y2="0" stroke="rgba(169,201,255,0.35)" /><line x1="0" y1="-78" x2="0" y2="78" stroke="rgba(169,201,255,0.35)" />
      </g>
      {/* small gear */}
      <g className="bp-gear bp-gear--b" transform="translate(288 110)">
        <circle r="38" fill="none" stroke="#A9C9FF" strokeWidth="1.2" /><circle r="8" fill="none" stroke="#D8E7FF" />
        {Array.from({ length: 8 }).map((_, i) => <rect key={i} x="-4" y="-48" width="8" height="12" fill="none" stroke="#A9C9FF" transform={`rotate(${i * 45})`} />)}
      </g>
      {/* dimension lines */}
      <g stroke="#5685FF" strokeWidth="1" fill="none"><path d="M72 290H228M72 284v12M228 284v12" /><path d="M360 40V250M354 40h12M354 250h12" /></g>
      <text x="150" y="282" fill="#A9C9FF" fontFamily="JetBrains Mono Variable, monospace" fontSize="9" textAnchor="middle">Ø [DIM]</text>
      <text x="372" y="150" fill="#A9C9FF" fontFamily="JetBrains Mono Variable, monospace" fontSize="9" transform="rotate(90 372 150)" textAnchor="middle">[DIM]</text>
    </svg>
  )
}

export function InnovationLab({ compact = false }: { compact?: boolean }) {
  return (
    <section className="section lab" id="lab" aria-labelledby="lab-title">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal><SectionLabel index="06">Innovation Lab</SectionLabel></Reveal>
            <Reveal as="h2" className="display-l"><span id="lab-title">Beyond <span className="outline">code</span>, into <em className="serif">experiments</em></span></Reveal>
          </div>
          {compact && <Button to="/lab" variant="ghost">Enter the lab</Button>}
        </div>
        <div className="lab__grid">
          <Reveal className="lab__draw glass"><Blueprint /><p className="mono lab__cap">SHEET 01 · SCALE [N/A] · REV A</p></Reveal>
          <ol className="lab__notes">
            {labNotes.map((n) => (
              <Reveal as="li" key={n.id} className="lab__note">
                <p className="mono"><b>{n.code}</b> · {n.status}</p>
                <h3 className="display-m">{n.title}</h3>
                <p>{n.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
