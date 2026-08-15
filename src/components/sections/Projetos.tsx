import { ArrowUpRight, Github, ImageIcon } from 'lucide-react'
import { useReveal } from '@/hooks/useReveal'
import { Badge, SectionHead } from '@/components/ui'
import { stagger } from '@/lib/css'
import type { Project } from '@/types/content'
import './Projetos.css'

/**
 * Sem `cover_url`, renderiza o estado vazio com a especificação de
 * enquadramento — e nenhuma requisição de imagem sai. Placeholder honesto
 * comunica "em construção"; foto de banco de imagens comunicaria "inventado".
 */
function Capa({ src, titulo }: { src: string | null; titulo: string }) {
  if (!src) {
    return (
      <div className="af-proj-capa vazia">
        <span className="af-proj-capa-ph">
          <ImageIcon size={22} aria-hidden="true" /> capa 16:10 · 1200×750px
        </span>
      </div>
    )
  }

  return (
    <div className="af-proj-capa">
      <img src={src} alt={`Interface do projeto ${titulo}`} loading="lazy" decoding="async" />
    </div>
  )
}

function Card({ projeto, indice }: { projeto: Project; indice: number }) {
  const rv = useReveal<HTMLElement>()
  // Link que não existe fica fora do card: href="#" com target="_blank" abre
  // uma aba em branco e conta como link quebrado na auditoria.
  const temLinks = Boolean(projeto.repo_url ?? projeto.live_url)

  return (
    <article className="af-proj af-slant rv" ref={rv} style={stagger(indice % 2, 0.09)}>
      <Capa src={projeto.cover_url} titulo={projeto.title} />

      <div className="af-proj-corpo">
        <div className="af-proj-top">
          <span className="af-proj-year">{projeto.year}</span>
          {projeto.is_featured && <Badge>destaque</Badge>}
        </div>

        <h3 className="af-proj-title">{projeto.title}</h3>
        <p className="af-proj-summary">{projeto.summary}</p>

        {temLinks && (
          <div className="af-proj-links">
            {projeto.repo_url && (
              <a href={projeto.repo_url} target="_blank" rel="noreferrer" className="af-proj-link">
                <Github size={15} aria-hidden="true" /> Código
                <span className="af-sr">de {projeto.title}</span>
              </a>
            )}
            {projeto.live_url && (
              <a href={projeto.live_url} target="_blank" rel="noreferrer" className="af-proj-link">
                <ArrowUpRight size={15} aria-hidden="true" /> Ver online
                <span className="af-sr">{projeto.title}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export function Projetos({ projetos }: { projetos: Project[] }) {
  const rv = useReveal<HTMLElement>()

  return (
    <section className="af-sec" id="projetos">
      <SectionHead
        title="Projetos desenvolvidos"
        lead="Uma seleção. O restante mora no GitHub."
        className="rv"
        ref={rv}
      />

      <div className="af-proj-grid">
        {projetos.map((projeto, i) => (
          <Card key={projeto.id} projeto={projeto} indice={i} />
        ))}
      </div>
    </section>
  )
}
