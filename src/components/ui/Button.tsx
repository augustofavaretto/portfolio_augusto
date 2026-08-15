import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cx } from '@/lib/css'
import './Button.css'

type Variant = 'primary' | 'ghost'

type Base = {
  variant?: Variant
  /** Ocupa a largura do container e centraliza o conteúdo. */
  full?: boolean
  children: ReactNode
  className?: string
}

type AsButton = Base &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof Base> & { href?: undefined }

type AsLink = Base & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof Base> & { href: string }

/**
 * Botão com o corte diagonal da marca. Vira <a> quando recebe href —
 * o CTA de currículo é download, não ação de aplicação.
 */
export function Button({ variant = 'primary', full, className, children, ...rest }: AsButton | AsLink) {
  const classes = cx('af-btn', `af-btn-${variant}`, full && 'af-btn-full', 'af-slant', className)

  if (typeof rest.href === 'string') {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    )
  }

  const { type = 'button', ...buttonProps } = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  )
}
