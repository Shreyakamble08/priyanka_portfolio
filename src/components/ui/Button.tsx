import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import './ui.css'

interface Props { to?: string; href?: string; variant?: 'primary' | 'ghost'; children: ReactNode; onClick?: () => void }

/** One button component for internal routes (to), external/mailto links (href) and actions (onClick). */
export function Button({ to, href, variant = 'primary', children, onClick }: Props) {
  const cls = `btn btn--${variant}`
  const inner = (<><span>{children}</span><ArrowUpRight size={18} aria-hidden /></>)
  if (to) return <Link to={to} className={cls}>{inner}</Link>
  if (href) return <a href={href} className={cls} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{inner}</a>
  return <button type="button" className={cls} onClick={onClick}>{inner}</button>
}
