import { useReveal } from '@/hooks/useReveal'
import { SectionHead } from '@/components/ui'
import { stagger } from '@/lib/css'
import type { ProcessStep } from '@/types/content'
import './ComoFunciona.css'

function Etapa({ etapa, indice }: { etapa: ProcessStep; indice: number }) {
  const rv = useReveal<HTMLElement>()

  return (
    <article className="af-proc af-slant rv" ref={rv} style={stagger(indice % 3, 0.07)}>
      <span className="af-proc-num" aria-hidden="true">
        {String(etapa.step).padStart(2, '0')}
      </span>

      <h3 className="af-proc-title">{etapa.title}</h3>
      <p className="af-proc-text">{etapa.description}</p>
    </article>
  )
}

/**
 * Grid de cards — a forma oposta à lista aberta de "Como eu trabalho", que vem
 * logo acima. As duas são sequências numeradas; o que as separa é o contêiner.
 *
 * A última etapa ocupa a linha inteira: sete itens em três colunas deixariam a
 * sétima órfã ao lado de dois vazios. Em largura total ela vira epílogo, o que
 * combina com ser a única etapa depois da entrega.
 */
export function ComoFunciona({ etapas }: { etapas: ProcessStep[] }) {
  const rv = useReveal<HTMLElement>()

  return (
    <section className="af-sec" id="como-funciona">
      <SectionHead
        title="Como funciona um projeto"
        lead="Do primeiro contato à entrega, com as etapas definidas."
        className="rv"
        ref={rv}
      />

      <div className="af-proc-grid">
        {etapas.map((etapa, i) => (
          <Etapa key={etapa.id} etapa={etapa} indice={i} />
        ))}
      </div>
    </section>
  )
}
