import { useCallback, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { ContatoInput } from '@/lib/schema'

type StatusEnvio = 'idle' | 'enviando' | 'enviado' | 'erro'

/**
 * O rate limit é um `raise exception` no trigger do banco, então chega aqui
 * como texto. Traduzir por conteúdo é frágil, mas a alternativa — devolver
 * um código estruturado — exigiria uma RPC só para isso.
 */
function traduzirErro(mensagem: string): string {
  if (mensagem.includes('Limite de mensagens')) {
    return 'Você já mandou três mensagens na última hora. Espere um pouco ou me chame direto no e-mail ao lado.'
  }
  if (/failed to fetch|networkerror|load failed/i.test(mensagem)) {
    return 'Não consegui falar com o servidor. Verifique sua conexão e tente de novo.'
  }
  return 'Algo deu errado no envio. Tente de novo em instantes — ou me chame pelo e-mail ao lado, que chega do mesmo jeito.'
}

export function useEnviarMensagem() {
  const [status, setStatus] = useState<StatusEnvio>('idle')
  const [erro, setErro] = useState<string | null>(null)

  const enviar = useCallback(async (dados: ContatoInput): Promise<boolean> => {
    if (!supabase) {
      setStatus('erro')
      setErro('O envio não está configurado neste ambiente. Me chame pelo e-mail ao lado.')
      return false
    }

    setStatus('enviando')
    setErro(null)

    try {
      // Sem .select() de propósito: o papel público tem insert e não tem
      // select em contact_messages. Pedir o retorno faria o insert falhar.
      const { error } = await supabase.from('contact_messages').insert({
        name: dados.name,
        email: dados.email,
        phone: dados.phone.trim(),
        message: dados.message,
      })

      if (error) {
        setStatus('erro')
        setErro(traduzirErro(error.message))
        return false
      }

      setStatus('enviado')
      return true
    } catch (e: unknown) {
      setStatus('erro')
      setErro(traduzirErro(e instanceof Error ? e.message : ''))
      return false
    }
  }, [])

  const reiniciar = useCallback(() => {
    setStatus('idle')
    setErro(null)
  }, [])

  return { status, erro, enviar, reiniciar }
}
