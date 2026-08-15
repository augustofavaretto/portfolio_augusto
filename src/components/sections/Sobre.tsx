import { useReveal } from '@/hooks/useReveal'
import { Photo, SectionHead } from '@/components/ui'
import { stagger } from '@/lib/css'
import { comDestaque } from '@/lib/texto'
import type { Profile, Stat } from '@/types/content'
import './Sobre.css'

function Estatistica({ stat, indice }: { stat: Stat; indice: number }) {
  const rv = useReveal<HTMLDivElement>()
  return (
    <div className="af-stat af-slant rv" ref={rv} style={stagger(indice)}>
      <span className="af-stat-value">{stat.value}</span>
      <span className="af-stat-label">{stat.label}</span>
    </div>
  )
}

export function Sobre({ perfil }: { perfil: Profile }) {
  const rvCabecalho = useReveal<HTMLElement>()
  const rvRetrato = useReveal<HTMLDivElement>()
  const rvTexto = useReveal<HTMLDivElement>()

  return (
    <section className="af-sec" id="sobre">
      <SectionHead title="Quem escreve o código" className="rv" ref={rvCabecalho} />

      <div className="af-about">
        <div className="rv" ref={rvRetrato}>
          <Photo src={perfil.avatar_url} alt={`${perfil.name}, desenvolvedor de software`} />
        </div>

        <div className="af-about-body">
          <div className="af-about-texto rv" ref={rvTexto}>
            {/* A chave é o índice porque a lista é conteúdo fixo: nunca
                reordena nem recebe item no meio. */}
            {perfil.pitch.map((paragrafo, i) => (
              <p className="af-about-text" key={i}>
                {comDestaque(paragrafo)}
              </p>
            ))}
            <p className="af-about-text af-about-cta">{perfil.pitch_cta}</p>
          </div>

          <div className="af-stats">
            {perfil.stats.map((stat, i) => (
              <Estatistica key={stat.label} stat={stat} indice={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
