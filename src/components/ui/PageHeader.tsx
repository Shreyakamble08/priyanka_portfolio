import type { ReactNode } from 'react'
import { SectionLabel } from './SectionLabel'

/** Big title block used at the top of every inner page so all pages feel like one system. */
export function PageHeader({ index, label, title, lead }: { index: string; label: string; title: ReactNode; lead?: string }) {
  return (
    <header className="container page-head">
      <SectionLabel index={index}>{label}</SectionLabel>
      <h1 className="display-xl page-head__title">{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </header>
  )
}
