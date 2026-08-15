import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * A página inteira sai de constantes locais; o Supabase só recebe a mensagem
 * do formulário de contato, em tempo de execução. Sem as variáveis,
 * `supabaseConfigurado` é falso na compilação, o tree-shaking remove o cliente
 * e o site sobe com um formulário que aceita a mensagem e não guarda em lugar
 * nenhum — sem erro visível para quem escreveu.
 *
 * Falhar o build é preferível a descobrir isso por uma mensagem perdida.
 */
function exigeVariaveisDoSupabase(): Plugin {
  return {
    name: 'exige-variaveis-do-supabase',
    apply: 'build',
    configResolved(config) {
      if (config.mode !== 'production') return

      const faltando = ['VITE_SUPABASE_URL', 'VITE_SUPABASE_ANON_KEY'].filter(
        (chave) => !config.env[chave],
      )
      if (faltando.length === 0) return

      throw new Error(
        `Build de produção sem ${faltando.join(' e ')}.\n` +
          'A página apareceria normal, mas o formulário de contato descartaria ' +
          'toda mensagem em silêncio.\n' +
          'Defina as variáveis no .env.local ou no painel da Vercel ' +
          '(Settings → Environment Variables) e rode de novo.',
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), exigeVariaveisDoSupabase()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
