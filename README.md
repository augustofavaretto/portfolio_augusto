# Portfólio — Augusto Favaretto

Página única em Vite + React + TypeScript. Domínio de destino: **augustofavaretto.com.br**.

Este arquivo é a documentação viva do projeto: o que está pronto, o que falta e por que cada
decisão de peso foi tomada. O schema do Supabase e as políticas de RLS estão em
[supabase/migrations/](supabase/migrations/).

O repositório contém só o que o site usa. Sem framework de utilitários, sem arquivo de
referência, sem asset que o navegador não peça.

## Rodando

```bash
npm install
cp .env.example .env.local   # preencha com URL e chave anon do Supabase
npm run dev                  # http://localhost:5173
npm run build                # typecheck + build de produção
npm run lint
```

**O build de produção falha de propósito quando as variáveis não estão definidas.** O
formulário de contato grava no Supabase em tempo de execução; sem as variáveis o
tree-shaking remove o cliente e o site sobe com um formulário que aceita a mensagem e não
guarda em lugar nenhum. O guarda está em `vite.config.ts`.

## A página

Sete seções, na ordem: **hero · sobre · trajetória · como trabalho · como funciona ·
projetos · contato**, mais o rodapé. Fixos por cima: a navegação superior, que fica sólida
com blur depois de 40px de rolagem e marca a seção visível, e o trilho lateral com as redes,
que some abaixo de 1080px.

O menu tem seis itens — um por seção navegável; hero e rodapé ficam de fora. O rótulo e a
âncora são campos separados em `data/nav.ts`: o item "habilidades" aponta para a seção
`#como-trabalho`, e trocar o texto do menu não quebra o link.

## O banco guarda só o que o visitante escreve

Toda a página — perfil, trajetória, método de trabalho, etapas do projeto, projetos e redes
— é constante em [`src/content/conteudo.ts`](src/content/conteudo.ts), tipada contra
`src/types/content.ts`. Para mudar um texto: edita, commita, sobe.

O Supabase tem **uma tabela**, `contact_messages`. É o único dado que não nasce no
repositório, porque não é escrito por mim.

É a mesma divisão do [nuvary_invest](https://github.com/augustofavaretto/nuvary_invest),
onde o banco tem `profiles`, `portfolio_assets` e `portfolio_transactions` — dado de
usuário — e o conteúdo da landing é constante no próprio arquivo da página.

Três razões, na ordem em que pesaram:

1. **Nada ali era dado.** As sete tabelas de conteúdo tinham uma linha por seção, nunca
   eram escritas pelo site e nunca mudavam sem um deploy junto. Era um Postgres fazendo o
   trabalho de um arquivo de texto — e cobrando uma ida ao SQL Editor por vírgula
   corrigida.
2. **Pausa do plano gratuito.** Projeto Supabase com pouca atividade em 7 dias é pausado.
   Um portfólio passa semanas sem visita; a página não pode depender disso para renderizar.
3. **Peso.** O cliente do Supabase saiu do caminho crítico e a página passou a exibir o
   texto sem esperar rede.

O preço é que mudança de conteúdo passa por commit. Para um site de uma pessoa só, que é
quem edita, isso é o fluxo — não o obstáculo.

### O que o visitante baixa

| | gzip | Quando carrega |
|---|---|---|
| JS principal | 72 kB | no primeiro acesso |
| CSS | 5,6 kB | no primeiro acesso |
| `FormularioContato` | 80 kB | só quando o formulário monta |

`react-hook-form`, `zod` e o cliente do Supabase ficam todos no segundo chunk: ninguém paga
por eles para ler o portfólio, só quem vai escrever uma mensagem. Com as quatro imagens
(retrato, logo e duas capas), o primeiro acesso fica em torno de **287 kB**.

## Supabase

```
supabase/migrations/
├── 0001_schema.sql                  schema original: 8 tabelas, RLS, trigger anti-spam
├── 0002_conteudo_sai_do_banco.sql   derruba as 7 de conteúdo; sobra contact_messages
└── 0003_contato_celular.sql         acrescenta a coluna phone
```

Cole no SQL Editor em ordem. As três juntas reproduzem o estado atual num banco limpo —
`0001` fica como histórico, e é `0002` quem deixa de pé só o que ainda existe.

`contact_messages` aceita `insert` do papel `anon` e nada mais: sem `select`, sem `update`,
sem `delete`. Um trigger `security definer` limita a **três mensagens por e-mail por hora**.
Nem eu leio a tabela pelo site — só pelo painel.

A coluna `phone` é anulável mesmo com o campo sendo obrigatório no formulário: um `not null`
falharia por causa das mensagens antigas, que não têm telefone, e não acrescentaria
garantia — quem valida é o zod antes do insert.

Os tipos em `src/types/database.ts` estão escritos à mão e podem ser regerados:

```bash
npx supabase gen types typescript --project-id SEU_ID > src/types/database.ts
```

## Estrutura

```
public/                 marca, retrato e capas de projeto
src/
├── styles/             tokens.css (marca) · globals.css (reset e base)
├── types/              content.ts (conteúdo) · database.ts (tabela do Supabase)
├── content/conteudo.ts TODO o conteúdo da página — é aqui que se edita
├── data/nav.ts         itens da navegação (configuração, não conteúdo)
├── lib/                css · format · icons · reveal · schema · supabase · texto
├── hooks/              useReveal · useTypewriter · useActiveSection ·
│                       useEnviarMensagem
├── components/
│   ├── ui/             Badge · Button · Field · Icon · Marca · Monogram ·
│   │                   Photo · SectionHead · Skeleton · WhatsAppIcon
│   ├── layout/         Nav · Rail · Footer
│   └── sections/       Hero · Sobre · Trajetoria · ComoTrabalho ·
│                       ComoFunciona · Projetos · Contato
└── App.tsx             monta a página
```

Seções recebem dados por props, vindos de `content/conteudo.ts`. Nenhuma seção consulta o
banco — a única ida ao Supabase é o `insert` do formulário, isolado em `useEnviarMensagem`.

## Decisões

**CSS autoral, sem framework de utilitários.** O design nasceu como CSS escrito à mão; ele
foi dividido por componente, não reescrito — reset e tokens em `styles/`, um arquivo por
componente ao lado dele.

O Tailwind chegou a ficar instalado, reservado para uma superfície nova (página de projeto,
`/admin`) que nunca existiu. Medindo antes de tirar: ele não gerava **uma única** classe
utilitária no CSS final, só as variáveis `--tw-*` — **4.976 bytes, 22% do arquivo**. Saiu
junto com duas dependências e o plugin do Vite. Se a `/admin` aparecer um dia, reinstalar é
um `npm i` e três linhas.

**Um token derivado a mais.** Sobre `--ink`, os roxos da marca medem 1,87:1 (`--purple`)
e 2,48:1 (`--violet`) — abaixo dos 4,5:1 de texto pequeno e dos 3:1 de elemento de
interface. Como preenchimento eles seguem intocados; onde o roxo vira texto miúdo, ícone
ou contorno de foco, entra `--violet-soft` (#9B84F7, 5,50:1). A paleta da marca não foi
alterada.

**Três sequências, três formas.** Trajetória, Como trabalho e Como funciona são listas
ordenadas em seguida na página. Sem diferença de forma o visitante lê a mesma seção três
vezes e desiste na terceira. Trajetória é timeline com trilho; **Como trabalho é lista
aberta sem card**, com numeral vazado e divisória; Como funciona é grid de cards com
marca-d'água. Converter Como trabalho em grid é a mudança que parece melhorar a
consistência e na prática apaga o contraste — não faça.

**A numeração vem de `step`, nunca do índice do array.** Item removido renumeraria a lista
em silêncio e a sequência passaria a mentir.

**Numeral vazado com rede de segurança.** `-webkit-text-stroke` não é padrão. A cor sólida
é declarada primeiro e o vazado entra dentro de `@supports`; sem essa ordem, um
`color: transparent` incondicional deixaria o número invisível onde a propriedade não
existe.

**A etapa 7 ocupa a linha inteira.** Sete cards em três colunas deixariam o último órfão ao
lado de dois vazios. Em largura total ele lê como epílogo, que combina com ser a única
etapa posterior à entrega. Em uma coluna a regra deixa de ter efeito, como desejado.

**Como funciona não publica prazo.** A especificação previa etiqueta de duração por etapa e
uma nota de prazo total, mas os números eram estimativa genérica. Prazo publicado vira
expectativa contratual, e nenhum daqueles valores tinha origem em projeto real. A seção
descreve o que acontece em cada etapa; a duração é assunto da proposta — que é o que a
própria etapa 2 diz.

**Texto corrido acompanha a largura da coluna.** Leads de seção, descrições da trajetória e
textos do método não têm `max-width`: a borda direita do parágrafo cai junto com a divisória
do item. O lead mantém um teto de 92ch, folgado o bastante para caber em uma linha no
desktop e quebrar sozinho abaixo de ~820px.

**Duotone da capa abre no hover do card, não da imagem.** Um alvo de interação por card. O
tratamento comum é o que impede a grade de projetos de virar colagem de prints com tons e
qualidades diferentes; a cor real é a recompensa da interação, não o estado padrão.

**Confirmação de envio em `<dialog>` nativo.** Aberto por `showModal()`, o navegador entrega
armadilha de foco, Escape para fechar, backdrop e camada de topo sem uma linha de JavaScript
nossa. Fica fora do `<form>` para o botão de fechar não ser candidato a submit. **O erro
continua inline**, ao lado dos campos que a pessoa precisa corrigir — mandá-lo para a modal
obrigaria a fechá-la para consertar o que deu errado.

**Foco em elemento cortado é anel interno.** O `clip-path` do corte diagonal recorta
também o `outline`, que ficaria invisível. Em botão cortado o foco vira `box-shadow`
interno.

**Reveal não vem embutido no primitivo.** `SectionHead` e `Photo` não trazem a classe
`rv`; quem decide animar a entrada é a seção. Primitivo que se esconde sozinho vira
conteúdo invisível quando o observer não roda.

**Marca oficial servida como arquivo.** `Marca` renderiza `public/logo-af-roxo.png` na
navegação e `public/logo-af-roxa.svg` no rodapé — trocar o logotipo é substituir o arquivo.
Como os dois centralizam a arte num quadrado, quem define o tamanho é `--arte` (a altura da
arte, não a da caixa) e margens negativas devolvem o vazio ao layout. `Monogram` continua
sendo o desenho grande e animado do hero, inline para o parallax separar os grupos A e F.

**Destaque no conteúdo por marcação, não por JSX.** `PROFILE.pitch` aceita `**assim**` e
`lib/texto.tsx` converte em `<strong>` — 28 linhas, sem `dangerouslySetInnerHTML`. O
conteúdo continua legível como texto corrido no arquivo.

## Fontes

DM Mono e Poppins vêm do Google Fonts, carregadas em `index.html`. **Arboria Black** é
comercial (Adobe Fonts) e ainda não está ativa — o stack cai em Poppins 900. Para ativar,
cole o `<link>` do Typekit no lugar marcado por comentário em `index.html`; a família
`arboria` assume sozinha, sem alterar código.

## Imagens

O retrato entra por `public/foto-augusto.webp` — original 3332×5000 cortado em 4:5
centralizado e reencodado com `cwebp -q 80`, de 4 MB para 77 kB.

**Capas de projeto: 16:10 por preenchimento, não por corte.** As duas capas saíram de
capturas com proporção errada — Nuvary a 2,03:1 (larga demais) e Convite a 1,39:1 (alta
demais). Cortar para 16:10 decepava o título de uma e o cabeçalho da outra, então a
proporção foi completada com a própria cor de fundo de cada página (`#030815` em cima e
embaixo na primeira, `#0c111f` nas laterais da segunda). Nenhum pixel do conteúdo se perdeu
e a faixa acrescentada não tem emenda visível. Saída em 1600×1000, `cwebp -q 82`: 48 kB e
73 kB. Os PNGs originais ficam em `fotos_projetos/`, fora do versionamento.

Projeto sem capa cai no estado vazio e **não dispara requisição de imagem**; projeto sem
demo esconde o link em vez de apontar para `#`.

## Pendente

### Conteúdo

| Onde | O que falta |
|---|---|
| `PROFILE.stats` | "+5 anos" e "+20 projetos" — números de rascunho, nunca confirmados |
| `PROFILE.resume_url` | sem PDF, o segundo CTA do hero não é renderizado |
| Trajetória | as três primeiras entradas são projetos próprios, todas com o cargo "Desenvolvedor Full Stack"; um recrutador lê três empregos |
| MBAs | as três entradas da USP/Esalq estão sem descrição |

### SEO e descoberta — nada disso existe hoje

| Onde | O que falta |
|---|---|
| `index.html` | meta description ainda cita "React, Node e Python"; Python saiu da stack e o site virou para cliente |
| `index.html` | JSON-LD `schema.org/Person` |
| `public/` | `og-image.png` (1200×630) — sem ela o link no WhatsApp e no LinkedIn aparece sem imagem |
| `public/` | `robots.txt` e `sitemap.xml` |

Dados confirmados que o JSON-LD vai precisar, e que saíram de `PROFILE` na limpeza de código
morto por não serem lidos por nenhuma seção:

| Campo | Valor |
|---|---|
| `jobTitle` | Software Developer |
| `address` | Passo Fundo, RS — Brasil |

**Os links de repositório e demo dos dois projetos são reais e foram conferidos** — apontam
para `github.com/augustofavaretto/...`, `nuvary-invest.vercel.app` e
`formatura.augustofavaretto.com.br`.

## Deploy e DNS

Projeto na Vercel: `prj_6ClJd72W3dNkYjhfJ5lK7UtwBiL5`.

```bash
npm i -g vercel
vercel --prod
```

`VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` entram em Settings → Environment Variables.
Sem elas o build de produção falha de propósito — ver o guarda em `vite.config.ts`.

**Apontando augustofavaretto.com.br**, registrado no Registro.br:

1. Vercel → Project → Settings → Domains → adicionar `augustofavaretto.com.br` e
   `www.augustofavaretto.com.br`
2. No Registro.br, em *Alterar servidores DNS*, escolher "Usar outro provedor" e configurar o
   que a Vercel mostrar — normalmente `A` em `@` → `76.76.21.21` e `CNAME` em `www` →
   `cname.vercel-dns.com`
3. Propagação leva de 30 minutos a 24 horas; o HTTPS a Vercel emite sozinha quando o DNS
   resolve
4. Definir um dos dois como principal e redirecionar o outro

## Fases

- [x] **1 — Fundação:** scaffold, tokens, fontes, primitivos de `ui/`
- [x] **2 — Seções com dados locais** e responsivo de 320px a 1920px
- [x] **3 — Supabase:** schema, RLS e o conteúdo saindo do banco (ver abaixo)
- [x] **4 — Contato:** react-hook-form + zod, honeypot, rate limit verificado e
      confirmação em modal
- [ ] **5 — Polimento:** SEO, OG image, Lighthouse ≥ 90, teste em aparelho real
- [ ] **6 — Publicação:** deploy na Vercel, domínio, Search Console, analytics

O deploy saiu da Fase 2 por decisão do cliente: o projeto na Vercel já existe ligado ao
domínio, e a publicação acontece de uma vez só no fim.

A Fase 3 andou para trás e melhorou. Ela subiu sete tabelas de conteúdo e hooks lendo do
banco; a página passou a depender do Supabase para renderizar texto. Primeiro o conteúdo
virou build-time, depois saiu do banco de vez. O que ficou da Fase 3 é o que valia: schema,
RLS e o trigger anti-spam de `contact_messages`.

### Verificado no navegador

- Contraste: `--dim` 5,38:1, `--mist` 6,31:1, `--violet-soft` 5,50:1, branco sobre
  `--purple` 8,77:1 — todos acima dos 4,5:1 de texto pequeno
- Sem scroll horizontal de 320px a 1920px, medido por `scrollTo(4000, 0)`
- Zero erro e zero aviso no console
- Hierarquia de títulos: um `h1`, um `h2` por seção, `h3` nos itens
- Envio do formulário de ponta a ponta, com o `fetch` interceptado para não gravar no banco:
  diálogo abre como modal real, foco entra na caixa, campos limpos

### Corrigido durante a decomposição

- `useReveal` da referência varria o DOM uma vez na montagem; elemento criado depois nunca
  era observado e ficava preso em `opacity: 0`. Agora quem registra é o próprio elemento,
  por `ref`, num observer único.
- `useActiveSection` recebia um array novo a cada render e recriava o observer; o hero não
  estava na lista, então "sobre" aparecia ativo já no topo. Ambos resolvidos, e quando duas
  seções dividem a faixa vence a primeira na ordem do documento.
- `useTypewriter` dependia da identidade do array de cargos, que mudava a cada render.
- `period` era texto pronto na referência: `src/lib/format.ts` monta a partir de
  `start_date` e `end_date`, fora do JSX.
- `.af-proj.big` era aplicada no JSX e nunca definida no CSS — saiu.
- O formulário virou `<form>` de verdade, com `<output>` anunciando o resultado.
- O `clip-path` do corte diagonal recortava o `outline` do foco; em elemento cortado o anel
  passou a ser interno.

### Aberto

- **Placeholder dos campos** mede 4,09:1 sobre `--ink-deep` — o único texto da página abaixo
  dos 4,5:1. Subir a opacidade resolve.
- **Linha longa no desktop largo.** Com o texto acompanhando a coluna, a 1920px a trajetória
  e o método passam de 130 caracteres por linha, acima da faixa confortável de leitura. Um
  teto de ~100ch recuperaria conforto sem abrir vão perceptível.
- **Selo "destaque" nos dois projetos.** Com dois de dois marcados, o selo não distingue
  nada.
- **`contact_messages.ip_hash`** não tem como ser preenchida pelo cliente; segue nula. O
  rate limit é por e-mail.
- **Peso do `@supabase/supabase-js`:** ~28 kB gzip, hoje no chunk do formulário. A
  biblioteca traz auth, realtime e storage, e a página faz um `insert` e mais nada. Trocar
  por `@supabase/postgrest-js` devolveria a maior parte disso. Avaliar na Fase 5, junto com
  o Lighthouse.
