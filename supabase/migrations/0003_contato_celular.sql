-- Campo de celular no formulário de contato.
--
-- Reexecutável: `if not exists` deixa rodar de novo sem erro.
--
-- A coluna fica anulável mesmo com o campo sendo obrigatório no formulário.
-- Um `not null` aqui falharia por causa das mensagens já gravadas, que não
-- têm telefone, e não acrescentaria garantia: quem valida é o zod antes do
-- insert. Se um dia a tabela for limpa, dá para apertar a restrição.
--
-- RODE ISTO ANTES DE PUBLICAR a versão do site que envia o campo: sem a
-- coluna, o insert falha e o formulário para de gravar.

alter table public.contact_messages
  add column if not exists phone text;
