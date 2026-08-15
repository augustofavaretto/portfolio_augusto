import type { Ref } from 'react'
import { cx } from '@/lib/css'
import './SectionHead.css'

type SectionHeadProps = {
  title: string
  lead?: string
  className?: string
  ref?: Ref<HTMLElement>
}

/**
 * Abertura de seção: título e linha de apoio.
 *
 * O reveal não vem embutido — quem decide animar é a seção, passando "rv"
 * em className e a ref do useReveal. Primitiva que se esconde sozinha vira
 * conteúdo invisível quando o observer não roda.
 */
export function SectionHead({ title, lead, className, ref }: SectionHeadProps) {
  return (
    <header className={cx('af-head', className)} ref={ref}>
      <h2 className="af-h2">{title}</h2>
      {lead && <p className="af-lead">{lead}</p>}
    </header>
  )
}
