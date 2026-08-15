import type { CSSProperties } from 'react'

/**
 * Custom properties inline não passam pelo tipo CSSProperties do React.
 * Em vez de espalhar `as CSSProperties` por todo JSX, o cast fica aqui.
 *
 *   <div style={vars({ '--d': '0.24s' })} />
 */
export function vars(props: Record<`--${string}`, string | number>): CSSProperties {
  return props as CSSProperties
}

/** Atraso escalonado para reveals em lista, em segundos. */
export function stagger(index: number, step = 0.08): CSSProperties {
  return vars({ '--d': `${(index * step).toFixed(2)}s` })
}

/** Junta classes ignorando falsy, sem depender de biblioteca. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}
