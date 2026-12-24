import type { ReactNode, ElementType } from 'react'

/** Glass surface wrapper. `as` lets you render it as article/li/aside etc. */
export function GlassPanel({ children, className = '', as: Tag = 'div' }: { children: ReactNode; className?: string; as?: ElementType }) {
  return <Tag className={`glass ${className}`}>{children}</Tag>
}
