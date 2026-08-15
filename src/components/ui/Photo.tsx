import { cx } from '@/lib/css'
import './Photo.css'

type PhotoProps = {
  src?: string | null
  alt: string
  className?: string
}

/**
 * Retrato com o corte diagonal da marca, na cor original da foto. Sem foto,
 * renderiza o estado vazio com a especificação de enquadramento — melhor do
 * que um buraco no layout.
 */
export function Photo({ src, alt, className }: PhotoProps) {
  if (!src) {
    return (
      <figure className={cx('af-photo', 'af-photo-vazio', 'af-slant', className)}>
        <svg viewBox="0 0 320 400" aria-hidden="true">
          <circle cx="160" cy="148" r="60" />
          <path d="M 44 400 C 44 304 96 252 160 252 C 224 252 276 304 276 400 Z" />
        </svg>
        <figcaption>
          sua foto entra aqui
          <span>4:5 · 1200×1500px · fundo escuro</span>
        </figcaption>
      </figure>
    )
  }

  return (
    <figure className={cx('af-photo', 'af-slant', className)}>
      <img src={src} alt={alt} loading="lazy" decoding="async" width={1200} height={1500} />
    </figure>
  )
}
