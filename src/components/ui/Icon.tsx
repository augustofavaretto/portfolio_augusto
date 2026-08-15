import type { LucideProps } from 'lucide-react'
import { ICONS, isIconName } from '@/lib/icons'

type IconProps = LucideProps & {
  /** Nome no formato kebab-case do lucide. Nome desconhecido não renderiza nada. */
  name: string
}

/** Resolve o ícone que vem do banco como texto. */
export function Icon({ name, ...rest }: IconProps) {
  if (!isIconName(name)) return null
  const Glyph = ICONS[name]
  return <Glyph aria-hidden="true" {...rest} />
}
