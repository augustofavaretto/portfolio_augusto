/**
 * Conteúdo da página. Edite aqui — é a fonte da verdade.
 *
 * Nada disto vem de banco: o Supabase guarda só as mensagens do formulário de
 * contato. Para mudar um texto, altere a constante, commite e o deploy sobe.
 *
 * A ordem dos arrays é a ordem em que as coisas aparecem na tela. Cada `id` é
 * chave de React: precisa ser único dentro da lista e não deveria mudar depois
 * de escrito.
 */

import { whatsappHref } from '@/lib/format'
import type {
  Experience,
  ProcessStep,
  Profile,
  Project,
  Social,
  WorkMethod,
} from '@/types/content'

export const PROFILE: Profile = {
  name: 'Augusto Favaretto',
  roles: ['Cientista da Computação', 'Desenvolvedor Full Stack', 'Software Developer'],
  headline: 'Transformo regra de negócio confusa em software totalmente personalizado',
  pitch: [
    'Sou **Augusto Favaretto**, bacharel em Ciência da Computação pela Universidade Atitus, com certificação AWS em computação em nuvem.',
    'Desenvolvo sistemas sob medida para empresas cujos processos não se encaixam em soluções genéricas de mercado. Na prática, isso significa substituir controles em planilha, integrar dados que hoje estão dispersos entre sistemas e automatizar rotinas que consomem horas da sua equipe.',
    'A arquitetura é definida considerando o crescimento da operação, para que o desempenho do sistema acompanhe o aumento de volume sem necessidade de reconstrução.',
  ],
  pitch_cta:
    'Vamos mapear como a sua operação funciona hoje? A partir desse levantamento, apresento a proposta de sistema com escopo, prazo e investimento.',
  email: 'contato@augustofavaretto.com.br',
  phone: '(54) 99695-1473',
  avatar_url: '/foto-augusto.webp',
  resume_url: null,
  stats: [
    { value: '+5', label: 'anos escrevendo código' },
    { value: '+20', label: 'projetos entregues' },
  ],
}

export const EXPERIENCES: Experience[] = [
  {
    id: 'portfolio',
    kind: 'work',
    title: 'Desenvolvedor Full Stack',
    org: 'Portfólio Profissional',
    description:
      'Landing page para destacar a trajetória profissional, habilidades e projetos desenvolvidos.',
    start_date: '2026-07-26',
    end_date: null,
  },
  {
    id: 'convite-formatura',
    kind: 'work',
    title: 'Desenvolvedor Full Stack',
    org: 'Convite de Formatura',
    description:
      'Convite digital com contagem regressiva, roteiro com mapas e confirmação de presença.',
    start_date: '2026-07-17',
    end_date: '2026-07-18',
  },
  {
    id: 'nuvary-invest',
    kind: 'work',
    title: 'Desenvolvedor Full Stack',
    org: 'Nuvary Invest',
    description:
      'Consultoria de investimentos com IA: carteira por perfil de risco, rebalanceamento sugerido, alertas de variação e educação financeira.',
    start_date: '2025-12-10',
    end_date: '2026-06-14',
  },
  /**
   * Só o ano aparece na tela — src/lib/format.ts resume start/end do mesmo ano
   * a "2026". Dia e mês abaixo são de preenchimento e nunca são exibidos.
   */
  {
    id: 'mba-growth',
    kind: 'mba',
    title: 'Growth Intelligence: Estratégia de Crescimento com Dados, IA e Experimentação',
    org: 'USP/Esalq',
    start_date: '2026-01-01',
    end_date: '2026-12-31',
  },
  {
    id: 'mba-ia-vendas',
    kind: 'mba',
    title: 'Inteligência Artificial e Automação em Vendas',
    org: 'USP/Esalq',
    start_date: '2026-01-01',
    end_date: '2026-12-31',
  },
  {
    id: 'mba-storytelling',
    kind: 'mba',
    title: 'Storytelling que Vende: Como Transformar Produtos em Desejo',
    org: 'USP/Esalq',
    start_date: '2026-01-01',
    end_date: '2026-12-31',
  },
  {
    id: 'atitus',
    kind: 'education',
    title: 'Bacharelado em Ciência da Computação',
    org: 'Universidade Atitus',
    start_date: '2021-02-01',
    end_date: '2026-12-01',
  },
]

/**
 * A ordem desenha um método: entender → resolver → tocar sozinho → somar com
 * o time → entregar. Não reordenar por tamanho de texto nem por alfabeto.
 * `step` é o que aparece na tela; mexer nele muda a numeração.
 */
export const WORK_METHOD: WorkMethod[] = [
  {
    id: 'comunicacao',
    step: 1,
    name: 'Comunicação',
    description:
      'Apresento os caminhos possíveis, com prazo e implicação técnica de cada um, e indico o que considero mais adequado. Auxilio na tomada de decisões do seu negócio.',
    icon: 'message-square',
  },
  {
    id: 'problemas',
    step: 2,
    name: 'Resolução de problemas',
    description:
      'Entendo a regra de negócio antes de escrever código. Falhas que têm origem em requisito mal compreendido não são corrigidas na implementação.',
    icon: 'lightbulb',
  },
  {
    id: 'autonomia',
    step: 3,
    name: 'Autonomia',
    description:
      'Recebo a demanda, identifico as lacunas e concentro as dúvidas em pontos que realmente bloqueiam o andamento. O acompanhamento do seu lado fica restrito às validações necessárias.',
    icon: 'compass',
  },
  {
    id: 'time',
    step: 4,
    name: 'Trabalho em time',
    description:
      'Conduzo code review como discussão técnica e me adapto às convenções já adotadas pelo time. Trabalho em par quando o problema exige mais de uma perspectiva.',
    icon: 'users',
  },
  {
    id: 'entrega',
    step: 5,
    name: 'Foco em entrega',
    description:
      'Divido o escopo em incrementos que podem ir para produção de forma independente. Priorizo entregas funcionais em prazo curto sobre soluções completas em prazo longo.',
    icon: 'target',
  },
]

/**
 * As sete etapas, sem prazo. O texto descreve o que acontece em cada uma; a
 * duração é assunto da proposta, onde vira compromisso com escopo definido.
 */
export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'briefing',
    step: 1,
    title: 'Briefing e descoberta',
    description:
      'Levantamento do problema, dos usuários e dos critérios de sucesso.',
  },
  {
    id: 'proposta',
    step: 2,
    title: 'Proposta e escopo',
    description:
      'Escopo, exclusões, prazo e investimento formalizados em documento.',
  },
  {
    id: 'arquitetura',
    step: 3,
    title: 'Arquitetura e protótipo',
    description:
      'Modelo de dados, definição de stack e protótipo navegável para validação.',
  },
  {
    id: 'desenvolvimento',
    step: 4,
    title: 'Desenvolvimento',
    description:
      'Entregas parciais a cada ciclo, disponibilizadas em ambiente de homologação.',
  },
  {
    id: 'testes',
    step: 5,
    title: 'Testes e ajustes',
    description:
      'Testes automatizados, validação em dispositivos físicos e ajustes com sua equipe.',
  },
  {
    id: 'entrega',
    step: 6,
    title: 'Entrega e publicação',
    description:
      'Deploy, configuração de domínio, documentação e treinamento dos operadores.',
  },
  {
    id: 'suporte',
    step: 7,
    title: 'Suporte e evolução',
    description:
      'Correções cobertas durante o período de garantia; manutenção posterior sob contrato.',
  },
]

/**
 * Nuvary e Convite aparecem duas vezes na página: como card aqui e como
 * entrada em EXPERIENCES. O texto é o mesmo nos dois lugares de propósito —
 * ao editar um, edite o par.
 */
export const PROJECTS: Project[] = [
  {
    id: 'nuvary-invest',
    title: 'Nuvary Invest',
    summary:
      'Consultoria de investimentos com IA: carteira por perfil de risco, rebalanceamento sugerido, alertas de variação e educação financeira.',
    cover_url: '/projeto-nuvary-invest.webp',
    repo_url: 'https://github.com/augustofavaretto/nuvary_invest',
    live_url: 'https://nuvary-invest.vercel.app',
    year: '2026',
    is_featured: true,
  },
  {
    id: 'convite-formatura',
    title: 'Convite de Formatura',
    summary:
      'Convite digital com contagem regressiva, roteiro com mapas e confirmação de presença.',
    cover_url: '/projeto-convite-formatura.webp',
    repo_url: 'https://github.com/augustofavaretto/convite_formatura',
    live_url: 'https://formatura.augustofavaretto.com.br',
    year: '2026',
    is_featured: true,
  },
]

export const SOCIALS: Social[] = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/augustofavaretto', icon: 'github' },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://br.linkedin.com/in/augusto-favaretto-7245b81b9',
    icon: 'linkedin',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/augustofavaretto.dev',
    icon: 'instagram',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    // Derivado de PROFILE.phone: o número existe num lugar só. Trocar o
    // telefone acima já corrige o link, sem risco de os dois divergirem.
    url: whatsappHref(PROFILE.phone),
    icon: 'whatsapp',
  },
  {
    id: 'email',
    label: 'E-mail',
    url: 'mailto:contato@augustofavaretto.com.br',
    icon: 'mail',
  },
]
