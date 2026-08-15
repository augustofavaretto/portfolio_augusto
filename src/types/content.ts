/**
 * Formato do conteúdo consumido pelas seções.
 *
 * O conteúdo mora em src/content/conteudo.ts, escrito à mão. O Supabase não
 * participa da leitura — lá fica só o que o visitante gera, que é a mensagem
 * do formulário de contato.
 *
 * Por isso não há `sort_order` nem `is_published` em lugar nenhum: a ordem de
 * exibição é a ordem do array, e item que não deve aparecer não é listado.
 *
 * `id` é um slug curto e estável, usado só como chave de React. Precisa ser
 * único dentro da própria lista; fora disso não significa nada.
 */

export type Stat = { value: string; label: string }

export type Profile = {
  name: string
  /** Alternados pelo efeito de máquina de escrever do hero. */
  roles: string[]
  headline: string
  /** Um item por parágrafo. Aceita **destaque** no estilo do Markdown. */
  pitch: string[]
  /** Fecho da apresentação: parágrafo próprio, em destaque. */
  pitch_cta: string
  email: string
  phone: string
  avatar_url: string | null
  /** null esconde o segundo CTA do hero em vez de gerar link quebrado. */
  resume_url: string | null
  stats: Stat[]
}

/** Dita o rótulo e o ícone do item na timeline — ver Trajetoria.tsx. */
export type ExperienceKind = 'work' | 'education' | 'mba'

export type Experience = {
  id: string
  kind: ExperienceKind
  title: string
  org: string
  /** Opcional: sem descrição o parágrafo não é renderizado, em vez de abrir
   *  um bloco vazio embaixo do nome da organização. */
  description?: string
  /** ISO (YYYY-MM-DD). */
  start_date: string
  /** null = em andamento; src/lib/format.ts monta o texto do período. */
  end_date: string | null
}

/**
 * Item de "Como eu trabalho". A ordem é semântica — entender, resolver, tocar
 * sozinho, somar com o time, entregar —, não estética.
 */
export type WorkMethod = {
  id: string
  /** Numeração exibida. Vem daqui, nunca do índice do array: item removido
   *  renumeraria a lista em silêncio e a sequência passaria a mentir. */
  step: number
  name: string
  description: string
  /** Nome kebab-case do lucide, resolvido por src/lib/icons.ts. */
  icon: string
}

/** Etapa de "Como funciona um projeto". `step` dita a numeração, como acima. */
export type ProcessStep = {
  id: string
  step: number
  title: string
  description: string
}

export type Project = {
  id: string
  title: string
  summary: string
  /** Capa 16:10, mínimo 1200×750px. null renderiza o estado vazio e não
   *  dispara requisição de imagem nenhuma. */
  cover_url: string | null
  /** null esconde o link em vez de virar href="#": em portfólio, link
   *  quebrado custa mais caro que link ausente. */
  repo_url: string | null
  live_url: string | null
  year: string
  /** Ganha o selo "destaque" no card. */
  is_featured: boolean
}

export type Social = {
  id: string
  label: string
  url: string
  /** Nome kebab-case do lucide, resolvido por src/lib/icons.ts. */
  icon: string
}
