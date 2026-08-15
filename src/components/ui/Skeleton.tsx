import { cx, vars } from '@/lib/css'
import './Skeleton.css'

type SkeletonProps = {
  width?: string
  height?: string
  /** Aplica o corte diagonal, para placeholder de card. */
  slant?: boolean
  className?: string
}

/**
 * Placeholder de carregamento. Marcado como decorativo: quem usa leitor de
 * tela recebe o aviso pelo aria-busy do container, não por caixas vazias.
 */
export function Skeleton({ width = '100%', height = '1em', slant, className }: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={cx('af-skeleton', slant && 'af-slant', className)}
      style={vars({ '--sk-w': width, '--sk-h': height })}
    />
  )
}
