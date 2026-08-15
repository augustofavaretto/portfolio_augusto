import { Icon } from '@/components/ui'
import type { Social } from '@/types/content'
import './Rail.css'

/**
 * Trilho lateral com as redes. Some abaixo de 1080px.
 *
 * Fica fora da árvore de acessibilidade porque as mesmas redes aparecem por
 * extenso na seção Contato — mantê-lo anunciado faria o leitor de tela ler a
 * lista duas vezes. Os links também saem da tabulação, para não existir foco
 * em elemento que o leitor não anuncia.
 */
export function Rail({ redes }: { redes: Social[] }) {
  if (redes.length === 0) return null

  return (
    <aside className="af-rail" aria-hidden="true">
      <div className="af-rail-line" />
      {redes.map((rede) => (
        <a
          key={rede.id}
          href={rede.url}
          target="_blank"
          rel="noreferrer"
          className="af-rail-icon"
          tabIndex={-1}
        >
          <Icon name={rede.icon} size={17} />
        </a>
      ))}
      <div className="af-rail-line" />
    </aside>
  )
}
