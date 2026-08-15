import { z } from 'zod'

/**
 * Validação do formulário de contato.
 *
 * As mensagens dizem o que fazer, não só o que está errado — quem está
 * preenchendo quer resolver e seguir, não ser corrigido.
 */
export const contatoSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Diga ao menos como devo te chamar.')
    .max(120, 'Nome muito longo — use no máximo 120 caracteres.'),

  email: z
    .email('E-mail inválido. Confira se não faltou o @ ou o que vem depois dele.')
    .max(200, 'E-mail muito longo.'),

  /**
   * Validado pela contagem de dígitos, não pelo formato: máscara rígida
   * rejeita quem digita com ponto, sem parêntese ou com o +55 na frente, e
   * todos esses são números certos.
   */
  phone: z
    .string()
    .trim()
    .min(1, 'Informe um celular para eu conseguir te chamar.')
    .refine((v) => /^\+?[\d\s().-]+$/.test(v), 'Use apenas números, espaços e ( ) + - .')
    .refine((v) => {
      const digitos = v.replace(/\D/g, '')
      return digitos.length >= 10 && digitos.length <= 13
    }, 'Confira o número — com DDD ele tem 10 ou 11 dígitos.'),

  message: z
    .string()
    .trim()
    .min(10, 'Escreva pelo menos uma frase — assim eu já respondo com algo útil.')
    .max(4000, 'Mensagem muito longa. Resuma em até 4000 caracteres.'),

  /**
   * Honeypot. Escondido por CSS e fora da tabulação: humano nunca vê, bot que
   * preenche todos os campos entrega o disfarce. Precisa chegar vazio.
   */
  website: z.string().max(0).optional(),
})

export type ContatoInput = z.infer<typeof contatoSchema>
