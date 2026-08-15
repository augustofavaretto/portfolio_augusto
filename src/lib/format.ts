/**
 * Datas viram texto aqui, fora do JSX, para que nenhuma seção precise saber
 * como um par start/end vira "2025 — 2026".
 */

function ano(iso: string): number {
  // Data ISO pura é interpretada como UTC — ler em UTC evita virar o ano
  // para quem estiver a oeste de Greenwich.
  return new Date(iso).getUTCFullYear()
}

/**
 * Entrada em andamento mostra só o ano de início: quem diz que continua é o
 * selo "atual" ao lado. Repetir a palavra no período dizia a mesma coisa duas
 * vezes na mesma linha.
 */
export function periodo(start: string, end: string | null): string {
  const inicio = ano(start)
  if (end === null) return `${inicio}`
  const fim = ano(end)
  return inicio === fim ? `${inicio}` : `${inicio} — ${fim}`
}

export function emAndamento(end: string | null): boolean {
  return end === null
}

/**
 * Link de conversa no WhatsApp. O número é guardado no formato brasileiro de
 * leitura — "(54) 99695-1473" — e o wa.me exige só dígitos com código do país,
 * então o 55 entra aqui quando o número vem sem ele.
 */
export function whatsappHref(phone: string): string {
  const digitos = phone.replace(/\D/g, '')
  const comPais = digitos.length <= 11 ? `55${digitos}` : digitos
  return `https://wa.me/${comPais}`
}
