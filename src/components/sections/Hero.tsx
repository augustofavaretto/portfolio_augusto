import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, Download } from 'lucide-react'
import { useTypewriter } from '@/hooks/useTypewriter'
import { Button, Monogram } from '@/components/ui'
import { vars } from '@/lib/css'
import type { Profile } from '@/types/content'
import './Hero.css'

export function Hero({ perfil }: { perfil: Profile }) {
  const digitado = useTypewriter(perfil.roles)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const brilho = useRef<HTMLDivElement>(null)
  const quadro = useRef(0)

  const aoMover = useCallback((e: MouseEvent) => {
    cancelAnimationFrame(quadro.current)
    quadro.current = requestAnimationFrame(() => {
      const w = window.innerWidth
      const h = window.innerHeight
      setTilt({ x: (e.clientX - w / 2) / 34, y: (e.clientY - h / 2) / 34 })
      brilho.current?.style.setProperty('--gx', `${e.clientX}px`)
      brilho.current?.style.setProperty('--gy', `${e.clientY}px`)
    })
  }, [])

  useEffect(() => {
    // Com movimento reduzido o listener nem chega a ser registrado.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    window.addEventListener('mousemove', aoMover, { passive: true })
    return () => {
      window.removeEventListener('mousemove', aoMover)
      cancelAnimationFrame(quadro.current)
    }
  }, [aoMover])

  const [primeiroNome, ...sobrenome] = perfil.name.split(' ')

  return (
    <section className="af-hero" id="topo">
      <div className="af-glow" ref={brilho} />

      <div className="af-hero-inner">
        <div className="af-hero-left">
          <h1 className="af-h1 stg" style={vars({ '--d': '0.05s' })}>
            {primeiroNome}
            <br />
            <span className="af-h1-grad">{sobrenome.join(' ')}</span>
          </h1>

          <p className="af-typed stg" style={vars({ '--d': '0.18s' })}>
            <span className="af-typed-prefix">$</span> {digitado}
            <span className="af-caret" />
          </p>

          <p className="af-hero-pitch stg" style={vars({ '--d': '0.3s' })}>
            {perfil.headline}
          </p>

          <div className="af-hero-cta stg" style={vars({ '--d': '0.42s' })}>
            <Button onClick={() => document.getElementById('projetos')?.scrollIntoView()}>
              Ver projetos <ArrowRight size={17} />
            </Button>

            {/* Só existe quando há PDF: enquanto profile.resume_url for null,
                o hero fica com um CTA só. */}
            {perfil.resume_url && (
              <Button variant="ghost" href={perfil.resume_url} download>
                Baixar currículo <Download size={16} />
              </Button>
            )}
          </div>
        </div>

        <div className="af-hero-right stg" style={vars({ '--d': '0.2s' })}>
          <Monogram tilt={tilt} title={`Monograma AF, marca de ${perfil.name}`} />
        </div>
      </div>
    </section>
  )
}
