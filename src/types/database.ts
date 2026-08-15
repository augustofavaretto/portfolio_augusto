/**
 * Tipos das tabelas do Supabase.
 *
 * Só existe uma: o banco guarda apenas o que o visitante gera. Todo o conteúdo
 * da página é constante em src/content/conteudo.ts.
 *
 * Escrito à mão a partir de supabase/migrations/. Dá para regerar:
 *
 *   npx supabase gen types typescript --project-id SEU_ID > src/types/database.ts
 */

type Tabela<Row, Insert = Partial<Row>> = {
  Row: Row
  Insert: Insert
  Update: Partial<Insert>
  Relationships: []
}

export type Database = {
  public: {
    Tables: {
      contact_messages: Tabela<
        {
          id: string
          name: string
          email: string
          phone: string | null
          subject: string | null
          message: string
          is_read: boolean | null
          ip_hash: string | null
          created_at: string | null
        },
        {
          name: string
          email: string
          phone?: string | null
          subject?: string | null
          message: string
        }
      >
    }
    Views: Record<never, never>
    Functions: Record<never, never>
    Enums: Record<never, never>
    CompositeTypes: Record<never, never>
  }
}
