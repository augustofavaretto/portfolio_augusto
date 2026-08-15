-- ============================================================
--  O conteúdo sai do banco.
--
--  Perfil, trajetória, soft skills, habilidades, projetos e redes passam a ser
--  constantes em src/content/conteudo.ts. O Supabase fica com uma tabela só:
--  contact_messages, o único dado que não é escrito por mim.
--
--  Por que: nenhuma dessas sete tabelas tinha mais de uma versão, nenhuma era
--  escrita pelo site e nenhuma mudava sem um deploy junto. Era um banco fazendo
--  o trabalho de um arquivo de texto, cobrando uma ida ao SQL Editor e uma
--  regeneração a cada vírgula corrigida.
--
--  As políticas de RLS, os grants e os índices caem junto com as tabelas —
--  não é preciso removê-los antes.
--
--  IRREVERSÍVEL. O conteúdo já está versionado em src/content/conteudo.ts;
--  o que se perde aqui é a cópia, não o original.
-- ============================================================

drop table if exists public.skills        cascade;
drop table if exists public.skill_groups  cascade;
drop table if exists public.experiences   cascade;
drop table if exists public.soft_skills   cascade;
drop table if exists public.projects      cascade;
drop table if exists public.socials       cascade;
drop table if exists public.profile       cascade;

-- Só as experiências usavam este enum.
drop type if exists public.experience_kind;
