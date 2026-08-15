/**
 * Observer único e compartilhado para o reveal no scroll.
 *
 * A versão da referência varria o DOM uma vez na montagem com
 * querySelectorAll('.rv'). Elemento que nasce depois — card que só existe
 * quando o Supabase responde — nunca era observado e ficava preso em
 * opacity: 0. Aqui quem registra é o próprio elemento, via ref.
 */

let observer: IntersectionObserver | null = null

function movimentoReduzido(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function instancia(): IntersectionObserver {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('in')
        observer?.unobserve(entry.target)
      }
    },
    { threshold: 0.1, rootMargin: '0px 0px -70px 0px' },
  )
  return observer
}

export function observar(el: Element): void {
  if (movimentoReduzido()) {
    el.classList.add('in')
    return
  }
  instancia().observe(el)
}

export function desobservar(el: Element): void {
  observer?.unobserve(el)
}
