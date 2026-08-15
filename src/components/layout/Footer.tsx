import { Marca } from '@/components/ui'
import './Footer.css'

export function Footer() {
  return (
    <footer className="af-footer">
      <Marca className="af-footer-brand" />
      <p>Desenvolvido por Augusto Favaretto</p>
      <p className="af-footer-year">© {new Date().getFullYear()}</p>
    </footer>
  )
}
