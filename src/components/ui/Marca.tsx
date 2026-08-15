import { cx } from '@/lib/css'
import './Marca.css'

type MarcaProps = {
  /** Arquivo em public/. Os formatos disponíveis trazem a mesma arte. */
  src?: string
  className?: string
}

/**
 * Marca AF oficial, servida como asset em vez de desenhada inline — trocar o
 * logotipo é substituir o arquivo em public/.
 *
 * O tamanho sai de `--arte` (altura da arte, não da caixa); Marca.css explica
 * por quê. O alt é vazio porque nos dois usos há texto ao lado dizendo a mesma
 * coisa: na barra, o aria-label do botão; no rodapé, a linha da assinatura.
 */
export function Marca({ src = '/logo-af-roxa.svg', className }: MarcaProps) {
  return <img className={cx('af-marca', className)} src={src} alt="" width={65} height={65} />
}
