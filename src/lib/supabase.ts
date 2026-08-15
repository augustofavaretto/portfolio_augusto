import { createClient } from '@supabase/supabase-js'
import type { Database } from '@/types/database'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

/**
 * Enquanto o .env.local não existir, a página serve o conteúdo de src/data/
 * em vez de mostrar erro em toda seção. É conveniência de desenvolvimento, não
 * fallback de runtime: erro de consulta com o cliente configurado aparece na
 * tela, não é engolido.
 */
const supabaseConfigurado = Boolean(url && anonKey)

if (!supabaseConfigurado && import.meta.env.DEV) {
  console.info(
    '[portfolio] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY ausentes — usando o conteúdo local de src/data/.',
  )
}

/**
 * A chave anon é pública por design; quem protege os dados é a RLS.
 * A service_role nunca entra no front.
 */
export const supabase = supabaseConfigurado ? createClient<Database>(url, anonKey) : null
