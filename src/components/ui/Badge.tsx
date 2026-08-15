import type { ReactNode } from 'react'
import { cx } from '@/lib/css'
import './Badge.css'

/** Selo em degradê: "atual" na trajetória, "destaque" nos projetos. */
export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx('af-badge', className)}>{children}</span>
}
