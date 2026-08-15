import { Suspense, lazy } from 'react'
import { Mail } from 'lucide-react'
import { whatsappHref } from '@/lib/format'
import { useReveal } from '@/hooks/useReveal'
import { Icon, Skeleton } from '@/components/ui'
import type { Profile, Social } from '@/types/content'
import './Contato.css'

// react-hook-form, zod e o cliente do Supabase só entram quando o chunk do
// formulário chega — é o único ponto da página que ainda fala com o banco.
const FormularioContato = lazy(() => import('./FormularioContato'))

type ContatoProps = {
  perfil: Profile
  redes: Social[]
}

function EsqueletoFormulario() {
  return (
    <div className="af-form-skel" aria-busy="true" aria-label="Carregando formulário">
      {[0, 1].map((i) => (
        <div key={i}>
          <Skeleton width="60px" height="11px" />
          <Skeleton height="46px" />
        </div>
      ))}
      <div>
        <Skeleton width="80px" height="11px" />
        <Skeleton height="118px" />
      </div>
      <Skeleton height="48px" slant />
    </div>
  )
}

/**
 * Leitura chega por props, como nas outras seções. A escrita fica em
 * useEnviarMensagem, chamado pelo formulário: a seção não importa o cliente
 * do Supabase.
 */
export function Contato({ perfil, redes }: ContatoProps) {
  const rvCta = useReveal<HTMLDivElement>()
  const rvForm = useReveal<HTMLDivElement>()

  return (
    <section className="af-sec af-contact" id="contato">
      <div className="af-cta rv" ref={rvCta}>
        {/* Cada linha precisa caber em 459px — a coluna mais estreita, num
            viewport de 1090px, logo antes do layout virar uma coluna só.
            Passar disso órfã uma palavra numa terceira linha. */}
        <h2 className="af-cta-title">
          O que vamos
          <br />
          <span className="af-h1-grad">desenvolver?</span>
        </h2>
        <p className="af-cta-text">
          Me conta sua ideia, mesmo que ainda esteja no esboço, que a gente projeta o caminho até
          ela virar software.
        </p>

        <div className="af-cta-direct">
          <a className="af-direct" href={`mailto:${perfil.email}`}>
            <Mail size={15} aria-hidden="true" /> {perfil.email}
          </a>
          <a
            className="af-direct"
            href={whatsappHref(perfil.phone)}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="whatsapp" size={15} /> {perfil.phone}
            <span className="af-sr">— abrir conversa no WhatsApp</span>
          </a>
        </div>

        <ul className="af-socials">
          {redes.map((rede) => (
            <li key={rede.id}>
              <a href={rede.url} target="_blank" rel="noreferrer" className="af-social">
                <Icon name={rede.icon} size={16} /> {rede.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="af-form af-slant rv" ref={rvForm}>
        <Suspense fallback={<EsqueletoFormulario />}>
          <FormularioContato />
        </Suspense>
      </div>
    </section>
  )
}
