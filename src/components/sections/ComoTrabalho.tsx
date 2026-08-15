import { useReveal } from '@/hooks/useReveal'
import { Icon, SectionHead } from '@/components/ui'
import { stagger } from '@/lib/css'
import type { WorkMethod } from '@/types/content'
import './ComoTrabalho.css'

function Item({ item, indice }: { item: WorkMethod; indice: number }) {
  const rv = useReveal<HTMLLIElement>()

  return (
    <li className="af-metodo-item rv" ref={rv} style={stagger(indice, 0.07)}>
      {/* aria-hidden porque o <ol> já anuncia a ordem: sem isto o leitor de
          tela diz "um, zero um, Comunicação técnica". */}
      <span className="af-metodo-num" aria-hidden="true">
        {String(item.step).padStart(2, '0')}
      </span>

      <div className="af-metodo-body">
        <h3 className="af-metodo-name">
          <Icon name={item.icon} size={17} aria-hidden="true" />
          {item.name}
        </h3>
        <p className="af-metodo-text">{item.description}</p>
      </div>
    </li>
  )
}

/**
 * Lista aberta, sem card — de propósito.
 *
 * Trajetória, esta seção e "Como funciona" são três sequências ordenadas em
 * seguida na página. Se as três tiverem a mesma forma, o visitante lê a mesma
 * coisa três vezes. Aqui a diferença é o respiro: numeral gigante vazado e
 * divisória horizontal, sem caixa. Converter isto em grid de cards uniformiza
 * as três e apaga o contraste.
 */
export function ComoTrabalho({ metodo }: { metodo: WorkMethod[] }) {
  const rv = useReveal<HTMLElement>()

  return (
    <section className="af-sec" id="como-trabalho">
      <SectionHead
        title="Como eu trabalho"
        lead="O processo na ordem em que ele acontece: da primeira conversa ao que entra em produção."
        className="rv"
        ref={rv}
      />

      <ol className="af-metodo">
        {metodo.map((item, i) => (
          <Item key={item.id} item={item} indice={i} />
        ))}
      </ol>
    </section>
  )
}
