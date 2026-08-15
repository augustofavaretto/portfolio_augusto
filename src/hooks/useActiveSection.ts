import { useEffect, useState } from 'react'

/**
 * Seção visível no momento, para marcar o link ativo da navegação.
 *
 * Dois cuidados que a versão da referência não tinha: a dependência é a lista
 * serializada (array novo a cada render recriava o observer), e quando mais de
 * uma seção está na faixa vence a primeira na ordem do documento, em vez da
 * última entrada que o callback processou.
 */
export function useActiveSection(ids: readonly string[]): string {
  const [ativa, setAtiva] = useState(ids[0] ?? '')
  const lista = ids.join(',')

  useEffect(() => {
    const ordem = lista.split(',').filter(Boolean)
    const visiveis = new Set<string>()

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visiveis.add(entry.target.id)
          else visiveis.delete(entry.target.id)
        }
        const primeira = ordem.find((id) => visiveis.has(id))
        if (primeira) setAtiva(primeira)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    for (const id of ordem) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }

    return () => io.disconnect()
  }, [lista])

  return ativa
}
