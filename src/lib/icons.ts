import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  ChevronDown,
  Compass,
  Download,
  Github,
  GraduationCap,
  Instagram,
  Lightbulb,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  RefreshCw,
  Send,
  Target,
  Users,
  X,
} from 'lucide-react'
import type { ComponentType } from 'react'
import type { LucideProps } from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

/**
 * O banco guarda o ícone como texto (soft_skills.icon, socials.icon).
 * O mapa é explícito de propósito: import dinâmico quebraria o tree-shaking
 * e aceitaria qualquer nome vindo da tabela como componente.
 *
 * O tipo é ComponentType<LucideProps> e não LucideIcon porque nem todo ícone
 * vem do lucide — marcas registradas, como o WhatsApp, entram desenhadas.
 */
export const ICONS = {
  'arrow-right': ArrowRight,
  'arrow-up-right': ArrowUpRight,
  briefcase: Briefcase,
  check: Check,
  'chevron-down': ChevronDown,
  compass: Compass,
  download: Download,
  github: Github,
  'graduation-cap': GraduationCap,
  instagram: Instagram,
  lightbulb: Lightbulb,
  linkedin: Linkedin,
  mail: Mail,
  'map-pin': MapPin,
  menu: Menu,
  'message-square': MessageSquare,
  phone: Phone,
  'refresh-cw': RefreshCw,
  send: Send,
  target: Target,
  users: Users,
  whatsapp: WhatsAppIcon,
  x: X,
} satisfies Record<string, ComponentType<LucideProps>>

type IconName = keyof typeof ICONS

export function isIconName(name: string): name is IconName {
  return name in ICONS
}
