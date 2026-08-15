import { Briefcase, GraduationCap } from 'lucide-react'
import { emAndamento, periodo } from '@/lib/format'
import { useReveal } from '@/hooks/useReveal'
import { Badge, SectionHead } from '@/components/ui'
import { stagger } from '@/lib/css'
import type { Experience, ExperienceKind } from '@/types/content'
import './Trajetoria.css'

/** O rótulo é o que separa graduação de pós na leitura — MBA sob "graduação"
 *  descreveria errado a formação. O ícone só separa trabalho de estudo. */
const ROTULO: Record<ExperienceKind, string> = {
  work: 'experiência',
  education: 'graduação',
  mba: 'MBA',
}

function Item({ item, indice }: { item: Experience; indice: number }) {
  const rv = useReveal<HTMLLIElement>()
  const atual = emAndamento(item.end_date)

  return (
    <li className="af-tl-item rv" ref={rv} style={stagger(indice, 0.09)}>
      <div className="af-tl-marker">
        {item.kind === 'work' ? <Briefcase size={14} /> : <GraduationCap size={14} />}
      </div>

      <div className="af-tl-body">
        <div className="af-tl-meta">
          <span className="af-tl-period">{periodo(item.start_date, item.end_date)}</span>
          {atual && <Badge>atual</Badge>}
          <span className="af-tl-kind">{ROTULO[item.kind]}</span>
        </div>

        <h3 className="af-tl-title">{item.title}</h3>
        <p className="af-tl-org">{item.org}</p>
        {item.description && <p className="af-tl-desc">{item.description}</p>}
      </div>
    </li>
  )
}

export function Trajetoria({ experiencias }: { experiencias: Experience[] }) {
  const rv = useReveal<HTMLElement>()

  return (
    <section className="af-sec" id="trajetoria">
      <SectionHead
        title="Formação e experiência"
        lead="Conheça melhor minha trajetória profissional."
        className="rv"
        ref={rv}
      />

      <ol className="af-timeline">
        {experiencias.map((item, i) => (
          <Item key={item.id} item={item} indice={i} />
        ))}
      </ol>
    </section>
  )
}
