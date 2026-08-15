export const NAV = [
  { id: 'sobre', label: 'sobre' },
  // O id é a âncora de rolagem e o alvo do observer — só o rótulo leva acento.
  { id: 'trajetoria', label: 'trajetória' },
  { id: 'como-trabalho', label: 'habilidades' },
  { id: 'como-funciona', label: 'como-funciona' },
  { id: 'projetos', label: 'projetos' },
  { id: 'contato', label: 'contato' },
] as const

/**
 * Inclui o hero: sem ele, "sobre" aparece marcado como seção ativa enquanto
 * a pessoa ainda está no topo da página.
 */
export const SECOES_OBSERVADAS: readonly string[] = ['topo', ...NAV.map((n) => n.id)]
