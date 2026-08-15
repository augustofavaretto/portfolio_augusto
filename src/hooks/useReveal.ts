import { useCallback } from 'react'
import { desobservar, observar } from '@/lib/reveal'

/**
 * Devolve uma ref para pendurar no elemento que tem a classe "rv".
 *
 *   const rv = useReveal<HTMLDivElement>()
 *   <div className="rv" ref={rv} />
 */
export function useReveal<T extends HTMLElement>() {
  return useCallback((node: T | null) => {
    if (!node) return
    observar(node)
    return () => desobservar(node)
  }, [])
}
