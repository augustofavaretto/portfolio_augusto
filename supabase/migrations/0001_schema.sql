-- ============================================================
--  Portfólio Augusto Favaretto — schema
--  Cole inteiro no SQL Editor do Supabase e execute uma vez.
-- ============================================================

-- ============ PERFIL (linha única) ============
create table public.profile (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  role         text not null,
  roles        text[] default '{}',        -- rotativo do typewriter
  headline     text,                       -- frase de impacto do hero
  pitch        text,                       -- pitch pessoal completo
  location     text,
  email        text,
  phone        text,
  avatar_url   text,
  resume_url   text,
  stats        jsonb default '[]',         -- [{value,label}]
  updated_at   timestamptz default now()
);

-- ============ FORMAÇÃO E EXPERIÊNCIA ============
create type public.experience_kind as enum ('work', 'education');

create table public.experiences (
  id          uuid primary key default gen_random_uuid(),
  kind        experience_kind not null,
  title       text not null,
  org         text not null,
  description text,
  start_date  date not null,
  end_date    date,                         -- null = atual
  is_current  boolean generated always as (end_date is null) stored,
  tags        text[] default '{}',
  sort_order  int default 0,
  created_at  timestamptz default now()
);
create index experiences_order_idx on public.experiences (start_date desc);

-- ============ SOFT SKILLS ============
create table public.soft_skills (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  description text,
  icon        text,                         -- nome kebab-case do lucide
  sort_order  int default 0
);

-- ============ HABILIDADES TÉCNICAS ============
create table public.skill_groups (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  sort_order int default 0
);

create table public.skills (
  id          uuid primary key default gen_random_uuid(),
  group_id    uuid references public.skill_groups(id) on delete cascade,
  name        text not null,
  level       smallint check (level between 1 and 5),
  is_featured boolean default false,        -- entra na faixa infinita
  sort_order  int default 0
);
create index skills_group_idx on public.skills (group_id, sort_order);

-- ============ PROJETOS ============
create table public.projects (
  id               uuid primary key default gen_random_uuid(),
  title            text not null,
  slug             text unique not null,
  summary          text not null,
  long_description text,
  cover_url        text,
  gallery          text[] default '{}',
  tech             text[] default '{}',
  repo_url         text,
  live_url         text,
  year             text,
  is_featured      boolean default false,
  is_published     boolean default true,
  sort_order       int default 0,
  created_at       timestamptz default now()
);
create index projects_pub_idx on public.projects (is_published, sort_order);

-- ============ REDES SOCIAIS ============
create table public.socials (
  id         uuid primary key default gen_random_uuid(),
  label      text not null,
  url        text not null,
  icon       text,
  sort_order int default 0
);

-- ============ MENSAGENS DE CONTATO ============
create table public.contact_messages (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text not null,
  subject    text,
  message    text not null,
  is_read    boolean default false,
  ip_hash    text,
  created_at timestamptz default now()
);

-- ============================================================
--  PRIVILÉGIOS DA DATA API
--
--  Necessários quando "Automatically expose new tables" está desligado no
--  projeto — que é a recomendação do próprio Supabase. Sem estes grants o
--  PostgREST devolve "permission denied" mesmo com a RLS liberando.
--
--  São a primeira camada: o papel anon nem chega a poder escrever nas tabelas
--  de conteúdo. A RLS é a segunda. Com a opção ligada estes comandos são
--  inofensivos, só repetem o que já vale.
-- ============================================================

grant usage on schema public to anon, authenticated;

grant select on
  public.profile,
  public.experiences,
  public.soft_skills,
  public.skill_groups,
  public.skills,
  public.projects,
  public.socials
to anon, authenticated;

-- Contato: o visitante insere e não lê. Insert sem select significa que o
-- cliente não pode encadear .select() no insert — a Fase 4 grava e pronto.
grant insert on public.contact_messages to anon, authenticated;
grant select on public.contact_messages to authenticated;

-- ============================================================
--  ROW LEVEL SECURITY
--  O front usa a chave anon: leitura liberada, escrita bloqueada.
--  A exceção é o formulário de contato, que só insere.
-- ============================================================

alter table public.profile          enable row level security;
alter table public.experiences      enable row level security;
alter table public.soft_skills      enable row level security;
alter table public.skill_groups     enable row level security;
alter table public.skills           enable row level security;
alter table public.projects         enable row level security;
alter table public.socials          enable row level security;
alter table public.contact_messages enable row level security;

create policy "leitura publica" on public.profile      for select using (true);
create policy "leitura publica" on public.experiences  for select using (true);
create policy "leitura publica" on public.soft_skills  for select using (true);
create policy "leitura publica" on public.skill_groups for select using (true);
create policy "leitura publica" on public.skills       for select using (true);
create policy "leitura publica" on public.socials      for select using (true);

create policy "leitura publica de projetos" on public.projects
  for select using (is_published = true);

create policy "visitante envia mensagem" on public.contact_messages
  for insert with check (true);

create policy "somente autenticado le" on public.contact_messages
  for select using (auth.role() = 'authenticated');

-- ============================================================
--  ANTI-SPAM: no máximo 3 mensagens por e-mail por hora
--
--  security definer é obrigatório aqui. Sem ele a função roda com o papel
--  de quem inseriu (anon), o select interno cai na política acima — que só
--  libera leitura para authenticated — e o count volta sempre zero. O
--  limite nunca dispararia, silenciosamente.
--
--  search_path fixo evita que um schema no caminho de busca sequestre a
--  resolução de nomes dentro de uma função com privilégio elevado.
-- ============================================================

create or replace function public.limita_contato()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (
    select count(*) from public.contact_messages
    where email = new.email
      and created_at > now() - interval '1 hour'
  ) >= 3 then
    raise exception 'Limite de mensagens atingido. Tente novamente mais tarde.';
  end if;
  return new;
end $$;

create trigger contato_rate_limit
  before insert on public.contact_messages
  for each row execute function public.limita_contato();
