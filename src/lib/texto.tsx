import { Fragment, type ReactNode } from 'react'

/**
 * Marca trechos de um texto de conteúdo em destaque, no estilo do Markdown:
 *
 *   'Sou **Augusto Favaretto**, bacharel em...'
 *
 * Existe para o conteúdo em src/content/conteudo.ts seguir legível como texto
 * corrido, em vez de virar um array de pedaços ou uma string com HTML dentro
 * — que exigiria dangerouslySetInnerHTML.
 *
 * Só entende `**`, de propósito. Delimitador ímpar (um `**` sem fechamento)
 * fica como texto literal, sem quebrar a renderização.
 */
export function comDestaque(texto: string): ReactNode {
  const partes = texto.split('**')

  // Par = todo `**` foi fechado. Ímpar sobrando: devolve o texto como está.
  if (partes.length % 2 === 0) return texto

  return partes.map((parte, i) =>
    i % 2 === 1 ? (
      <strong key={i}>{parte}</strong>
    ) : (
      <Fragment key={i}>{parte}</Fragment>
    ),
  )
}
