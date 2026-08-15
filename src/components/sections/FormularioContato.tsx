import { useRef } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Check, Send } from 'lucide-react'
import { contatoSchema } from '@/lib/schema'
import { useEnviarMensagem } from '@/hooks/useEnviarMensagem'
import { Button, Input, Textarea } from '@/components/ui'
import type { ContatoInput } from '@/lib/schema'

/**
 * Separado de Contato.tsx para virar chunk próprio: react-hook-form e zod
 * somam ~56 kB gzip e não fazem falta até alguém chegar no fim da página.
 * Importado por lazy() lá, com skeleton no lugar enquanto o chunk chega.
 */
export default function FormularioContato() {
  const { status, erro, enviar, reiniciar } = useEnviarMensagem()
  const dialogo = useRef<HTMLDialogElement>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ContatoInput>({
    resolver: zodResolver(contatoSchema),
    defaultValues: { name: '', email: '', phone: '', message: '', website: '' },
  })

  const aoEnviar = async (dados: ContatoInput) => {
    const ok = await enviar(dados)
    if (!ok) return
    reset()
    // showModal() lança se o diálogo já estiver aberto.
    if (!dialogo.current?.open) dialogo.current?.showModal()
  }

  /** Clique no backdrop tem o próprio <dialog> como alvo; na caixa, não. */
  const aoClicarNoDialogo = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogo.current) dialogo.current.close()
  }

  const enviando = status === 'enviando'
  // Depois de enviar, o botão só reabre quando a pessoa escreve de novo —
  // evita reenvio por clique repetido sem travar quem quer mandar outra.
  const bloqueado = enviando || (status === 'enviado' && !isDirty)

  return (
    <>
      <form
        onSubmit={handleSubmit(aoEnviar)}
        onChange={() => status !== 'idle' && !enviando && reiniciar()}
        noValidate
        aria-busy={enviando}
      >
        <Input
          id="af-nome"
          label="nome"
          placeholder="Como te chamo?"
          autoComplete="name"
          error={errors.name?.message}
          {...register('name')}
        />
        <Input
          id="af-email"
          label="e-mail"
          type="email"
          placeholder="voce@empresa.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
        {/* inputMode="tel" abre o teclado numérico no celular. */}
        <Input
          id="af-celular"
          label="celular"
          type="tel"
          inputMode="tel"
          placeholder="(54) 99999-9999"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register('phone')}
        />
        <Textarea
          id="af-msg"
          label="mensagem"
          placeholder="Conta rapidamente o que você precisa."
          error={errors.message?.message}
          {...register('message')}
        />

        {/* Honeypot: invisível e fora da tabulação. Não é campo de gente. */}
        <div className="af-honeypot" aria-hidden="true">
          <label htmlFor="af-website">Não preencha este campo</label>
          <input
            id="af-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register('website')}
          />
        </div>

        <Button type="submit" full disabled={bloqueado}>
          {enviando ? 'Enviando…' : status === 'enviado' ? 'Mensagem enviada' : 'Enviar mensagem'}
          {status === 'enviado' ? <Check size={16} /> : <Send size={15} />}
        </Button>

        {/* O sucesso vai para o diálogo; o erro fica aqui, ao lado dos campos
            que a pessoa precisa corrigir. <output> já carrega role="status"
            e aria-live="polite". */}
        <output className="af-form-msg">
          {status === 'erro' && erro && <span className="err">{erro}</span>}
        </output>
      </form>

      {/* <dialog> nativo: armadilha de foco, Escape para fechar, backdrop e
          camada de topo vêm do navegador. O foco volta sozinho para o botão
          de enviar quando fecha. Fica fora do <form> para o botão de fechar
          não ser candidato a submit. */}
      {/* As duas regras abaixo tratam <dialog> como elemento não interativo e
          pedem um handler de teclado ao lado do de clique. Aqui ele já existe
          e é nativo: aberto com showModal(), o Escape fecha sem código. */}
      {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
      <dialog
        ref={dialogo}
        className="af-modal"
        aria-labelledby="af-modal-titulo"
        onClick={aoClicarNoDialogo}
      >
        <div className="af-modal-caixa af-slant">
          <span className="af-modal-icone" aria-hidden="true">
            <Check size={24} />
          </span>

          <h2 id="af-modal-titulo" className="af-modal-titulo">
            Mensagem enviada
          </h2>
          {/* Quebras pedidas: uma frase por linha. Em telas estreitas a frase
              mais longa ainda quebra sozinha — o <br> garante a separação
              entre as três, não impede a quebra natural dentro de cada uma. */}
          <p className="af-modal-texto">
            Recebemos sua mensagem.
            <br />
            Agradeço sinceramente pelo seu contato.
            <br />
            Retornaremos em breve o mais rápido possível.
          </p>

          <Button full onClick={() => dialogo.current?.close()}>
            Fechar
          </Button>
        </div>
      </dialog>
    </>
  )
}
