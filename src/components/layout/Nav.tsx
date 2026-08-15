import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV, SECOES_OBSERVADAS } from '@/data/nav'
import { useActiveSection } from '@/hooks/useActiveSection'
import { Marca } from '@/components/ui'
import './Nav.css'

/** Rolagem sem behavior explícito honra o scroll-behavior do CSS, que o
 *  bloco de prefers-reduced-motion desliga. */
function irPara(id: string) {
  document.getElementById(id)?.scrollIntoView()
}

export function Nav() {
  const [aberto, setAberto] = useState(false)
  const [solida, setSolida] = useState(false)
  const ativa = useActiveSection(SECOES_OBSERVADAS)

  useEffect(() => {
    const aoRolar = () => setSolida(window.scrollY > 40)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  const navegar = (id: string) => {
    setAberto(false)
    irPara(id)
  }

  return (
    <>
      <nav className={`af-nav ${solida ? 'solid' : ''}`} aria-label="Navegação principal">
        <button
          className="af-brand"
          onClick={() => window.scrollTo({ top: 0 })}
          aria-label="Voltar ao topo"
        >
          <Marca src="/logo-af-roxo.png" />
        </button>

        <ul className="af-nav-list">
          {NAV.map((item) => (
            <li key={item.id}>
              <button
                className={`af-nav-link ${ativa === item.id ? 'on' : ''}`}
                onClick={() => navegar(item.id)}
                aria-current={ativa === item.id ? 'true' : undefined}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          className="af-burger"
          onClick={() => setAberto(!aberto)}
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={aberto}
          aria-controls="af-menu"
        >
          {aberto ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* inert tira os links da ordem de tabulação enquanto a gaveta está
          fechada — max-height 0 esconde aos olhos, não ao teclado. */}
      <div id="af-menu" className={`af-drawer ${aberto ? 'on' : ''}`} inert={!aberto}>
        {NAV.map((item) => (
          <button key={item.id} className="af-drawer-link" onClick={() => navegar(item.id)}>
            <span className="af-drawer-path">~/</span>
            {item.label}
          </button>
        ))}
      </div>
    </>
  )
}
