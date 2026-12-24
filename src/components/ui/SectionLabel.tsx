/** Small mono label: "[ 02 ] — ABOUT". Gives every section the same technical annotation. */
export function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <p className="mono section-label"><span>[ {index} ]</span> <i aria-hidden /> {children}</p>
  )
}
